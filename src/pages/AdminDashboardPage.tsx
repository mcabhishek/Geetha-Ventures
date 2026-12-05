import { useCallback, useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Download, LogOut, Plus, Trash2, Upload } from 'lucide-react';
import type { Enquiry, Project, ServiceItem, Testimonial } from '../types';

type Tab = 'enquiries' | 'projects' | 'testimonials' | 'services' | 'content';

export function AdminDashboardPage() {
  const [token, setToken] = useState<string>(() => localStorage.getItem('gv_admin_token') || '');
  const [userEmail, setUserEmail] = useState('');
  const [loginEmail, setLoginEmail] = useState('geethaventures11@gmail.com');
  const [loginPassword, setLoginPassword] = useState('');
  const [authError, setAuthError] = useState('');

  const [tab, setTab] = useState<Tab>('enquiries');
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [statusFilter, setStatusFilter] = useState('all');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const [projects, setProjects] = useState<Project[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [siteContent, setSiteContent] = useState<Record<string, string>>({});

  // New project form
  const [newProjTitle, setNewProjTitle] = useState('');
  const [newProjCategory, setNewProjCategory] = useState('Luxury Villas');
  const [newProjLocation, setNewProjLocation] = useState('');
  const [newProjStyle, setNewProjStyle] = useState('Contemporary');
  const [newProjArea, setNewProjArea] = useState('2400');
  const [newProjDesc, setNewProjDesc] = useState('');
  const [newProjImage, setNewProjImage] = useState('/images/project-luxury-apt.svg');

  // New testimonial form
  const [tName, setTName] = useState('');
  const [tLoc, setTLoc] = useState('');
  const [tCat, setTCat] = useState('Luxury Apartments');
  const [tQuote, setTQuote] = useState('');

  const authHeaders = useCallback(
    () => ({
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    }),
    [token]
  );

  const loadAllData = useCallback(async () => {
    if (!token) return;
    try {
      const meRes = await fetch('/api/auth/me', { headers: { Authorization: `Bearer ${token}` } });
      if (!meRes.ok) {
        setToken('');
        localStorage.removeItem('gv_admin_token');
        return;
      }
      const meData = await meRes.json();
      setUserEmail(meData.user?.email || '');

      const params = new URLSearchParams();
      if (statusFilter !== 'all') params.set('status', statusFilter);
      if (fromDate) params.set('from', fromDate);
      if (toDate) params.set('to', toDate);
      if (searchQuery) params.set('search', searchQuery);

      const [enqRes, projRes, testRes, servRes, contRes] = await Promise.all([
        fetch(`/api/admin/enquiries?${params.toString()}`, { headers: { Authorization: `Bearer ${token}` } }),
        fetch('/api/projects'),
        fetch('/api/admin/testimonials', { headers: { Authorization: `Bearer ${token}` } }),
        fetch('/api/services'),
        fetch('/api/content'),
      ]);

      if (enqRes.ok) setEnquiries(await enqRes.json());
      if (projRes.ok) setProjects(await projRes.json());
      if (testRes.ok) setTestimonials(await testRes.json());
      if (servRes.ok) setServices(await servRes.json());
      if (contRes.ok) setSiteContent(await contRes.json());
    } catch {
      // ignore
    }
  }, [token, statusFilter, fromDate, toDate, searchQuery]);

  useEffect(() => {
    loadAllData();
  }, [loadAllData]);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError('');
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || 'Login failed');
        return;
      }
      localStorage.setItem('gv_admin_token', data.token);
      setToken(data.token);
    } catch {
      setAuthError('Unable to reach server');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('gv_admin_token');
    setToken('');
  };

  const updateEnquiryStatus = async (id: number, status: string) => {
    await fetch(`/api/admin/enquiries/${id}`, {
      method: 'PATCH',
      headers: authHeaders(),
      body: JSON.stringify({ status }),
    });
    loadAllData();
  };

  const handleExportCsv = async () => {
    const res = await fetch('/api/admin/enquiries/export', {
      headers: { Authorization: `Bearer ${token}` },
    });
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'geetha-ventures-enquiries.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImageUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const form = new FormData();
    form.append('image', file);
    const res = await fetch('/api/admin/upload', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: form,
    });
    if (res.ok) {
      const data = await res.json();
      setNewProjImage(data.url);
    }
  };

  const handleAddProject = async (e: FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/admin/projects', {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify({
        title: newProjTitle,
        category: newProjCategory,
        location: newProjLocation,
        style: newProjStyle,
        area_sqft: Number(newProjArea) || 2000,
        description: newProjDesc,
        cover_image: newProjImage,
      }),
    });
    if (res.ok) {
      setNewProjTitle('');
      setNewProjLocation('');
      setNewProjDesc('');
      loadAllData();
    }
  };

  const handleDeleteProject = async (id: number) => {
    await fetch(`/api/admin/projects/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    loadAllData();
  };

  const handleAddTestimonial = async (e: FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/admin/testimonials', {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify({
        client_name: tName,
        location: tLoc,
        category: tCat,
        quote: tQuote,
        published: true,
      }),
    });
    if (res.ok) {
      setTName('');
      setTLoc('');
      setTQuote('');
      loadAllData();
    }
  };

  const handleDeleteTestimonial = async (id: number) => {
    await fetch(`/api/admin/testimonials/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    loadAllData();
  };

  const handleSaveContent = async (e: FormEvent) => {
    e.preventDefault();
    await fetch('/api/admin/content', {
      method: 'PUT',
      headers: authHeaders(),
      body: JSON.stringify(siteContent),
    });
    loadAllData();
  };

  if (!token) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F6F3EC] px-6">
        <div className="w-full max-w-md border border-[#181715]/15 bg-[#EFEAE0] p-8 shadow-xl">
          <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#9C7A54]">
            Geetha Ventures · Private Portal
          </p>
          <h1 className="mt-2 font-serif-editorial text-3xl text-[#181715]">
            Studio Admin Sign In
          </h1>
          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="block text-[11px] uppercase tracking-[0.15em] text-[#4A4742]">
                Admin Email
              </label>
              <input
                type="email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                required
                className="mt-1.5 w-full border border-[#181715]/20 bg-[#F6F3EC] px-3.5 py-2.5 text-sm outline-none focus:border-[#181715]"
              />
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-[0.15em] text-[#4A4742]">
                Password
              </label>
              <input
                type="password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="Default: StudioAdmin2026!"
                required
                className="mt-1.5 w-full border border-[#181715]/20 bg-[#F6F3EC] px-3.5 py-2.5 text-sm outline-none focus:border-[#181715]"
              />
            </div>
            {authError && <p className="text-xs font-medium text-red-700">{authError}</p>}
            <button
              type="submit"
              className="w-full bg-[#181715] py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#F6F3EC] hover:bg-[#5C4033] cursor-pointer"
            >
              Sign In
            </button>
          </form>
          <div className="mt-6 border-t border-[#181715]/10 pt-4 text-center">
            <Link to="/" className="text-xs text-[#4A4742] hover:text-[#181715]">
              ← Return to Public Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F6F3EC] text-[#181715]">
      <header className="border-b border-[#181715]/12 bg-[#EFEAE0] px-6 py-4 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
          <div>
            <Link to="/" className="font-serif-editorial text-2xl text-[#181715]">
              Geetha Ventures <span className="text-sm text-[#9C7A54]">Admin</span>
            </Link>
            <p className="text-[11px] text-[#4A4742]">Signed in as {userEmail}</p>
          </div>
          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="border border-[#181715]/20 px-4 py-2 text-xs uppercase tracking-[0.14em]"
            >
              View Live Site
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 bg-[#181715] px-4 py-2 text-xs uppercase tracking-[0.14em] text-[#F6F3EC] cursor-pointer"
            >
              <LogOut size={14} />
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-10 lg:px-10">
        {/* Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-[#181715]/12 pb-4">
          {(['enquiries', 'projects', 'testimonials', 'services', 'content'] as Tab[]).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`px-4 py-2 text-xs font-medium uppercase tracking-[0.15em] cursor-pointer ${
                tab === t
                  ? 'bg-[#181715] text-[#F6F3EC]'
                  : 'border border-[#181715]/15 text-[#4A4742] hover:text-[#181715]'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* ENQUIRIES TAB */}
        {tab === 'enquiries' && (
          <div className="mt-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="flex flex-wrap gap-3">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search name, phone, city..."
                  className="border border-[#181715]/20 bg-white px-3.5 py-2 text-xs outline-none"
                />
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="border border-[#181715]/20 bg-white px-3 py-2 text-xs outline-none"
                >
                  <option value="all">All Statuses</option>
                  <option value="New">New</option>
                  <option value="Contacted">Contacted</option>
                  <option value="Consultation Scheduled">Consultation Scheduled</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                  <option value="Closed">Closed</option>
                </select>
                <input
                  type="date"
                  value={fromDate}
                  onChange={(e) => setFromDate(e.target.value)}
                  className="border border-[#181715]/20 bg-white px-3 py-2 text-xs"
                />
                <input
                  type="date"
                  value={toDate}
                  onChange={(e) => setToDate(e.target.value)}
                  className="border border-[#181715]/20 bg-white px-3 py-2 text-xs"
                />
              </div>

              <button
                type="button"
                onClick={handleExportCsv}
                className="inline-flex items-center gap-2 border border-[#181715] px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] hover:bg-[#181715] hover:text-[#F6F3EC] cursor-pointer"
              >
                <Download size={14} />
                Export CSV
              </button>
            </div>

            <div className="mt-6 overflow-x-auto border border-[#181715]/12 bg-white">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-[#181715]/12 bg-[#EFEAE0] text-[10px] uppercase tracking-[0.15em] text-[#4A4742]">
                  <tr>
                    <th className="p-3.5">Client</th>
                    <th className="p-3.5">Location</th>
                    <th className="p-3.5">Scope</th>
                    <th className="p-3.5">Budget</th>
                    <th className="p-3.5">Date</th>
                    <th className="p-3.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#181715]/10">
                  {enquiries.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="p-8 text-center text-[#4A4742]">
                        No enquiries match the selected filters.
                      </td>
                    </tr>
                  ) : (
                    enquiries.map((enq) => (
                      <tr key={enq.id}>
                        <td className="p-3.5">
                          <p className="font-medium text-[#181715]">
                            {enq.full_name} {enq.reference_code ? `(${enq.reference_code})` : ''}
                          </p>
                          <p className="text-[#4A4742]">{enq.phone} · {enq.email}</p>
                        </td>
                        <td className="p-3.5">{enq.area}, {enq.city}</td>
                        <td className="p-3.5">
                          <p>{enq.property_type} ({enq.property_size})</p>
                          <p className="text-[#4A4742]">{enq.spaces} · {enq.style}</p>
                        </td>
                        <td className="p-3.5">{enq.budget}</td>
                        <td className="p-3.5 text-[#4A4742]">{enq.created_at.slice(0, 10)}</td>
                        <td className="p-3.5">
                          <select
                            value={enq.status}
                            onChange={(e) => updateEnquiryStatus(enq.id, e.target.value)}
                            className="border border-[#181715]/20 bg-[#F6F3EC] px-2.5 py-1.5 text-xs"
                          >
                            <option value="New">New</option>
                            <option value="Contacted">Contacted</option>
                            <option value="Consultation Scheduled">Consultation Scheduled</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Completed">Completed</option>
                            <option value="Closed">Closed</option>
                          </select>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* PROJECTS TAB */}
        {tab === 'projects' && (
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <form
              onSubmit={handleAddProject}
              className="space-y-4 border border-[#181715]/12 bg-[#EFEAE0] p-6 lg:col-span-5"
            >
              <h3 className="font-serif-editorial text-2xl">Add Portfolio Project</h3>
              <input
                type="text"
                value={newProjTitle}
                onChange={(e) => setNewProjTitle(e.target.value)}
                placeholder="Project Name *"
                required
                className="w-full border border-[#181715]/20 bg-white px-3.5 py-2.5 text-xs"
              />
              <select
                value={newProjCategory}
                onChange={(e) => setNewProjCategory(e.target.value)}
                className="w-full border border-[#181715]/20 bg-white px-3.5 py-2.5 text-xs"
              >
                <option>Luxury Villas</option>
                <option>Residential Interiors</option>
                <option>Modular Kitchens</option>
                <option>Living Rooms</option>
                <option>Bedrooms</option>
                <option>Wardrobes</option>
                <option>Commercial Interiors</option>
                <option>Architectural Projects</option>
                <option>Construction Projects</option>
              </select>
              <input
                type="text"
                value={newProjLocation}
                onChange={(e) => setNewProjLocation(e.target.value)}
                placeholder="Location (e.g. Banjara Hills, Hyderabad) *"
                required
                className="w-full border border-[#181715]/20 bg-white px-3.5 py-2.5 text-xs"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  value={newProjStyle}
                  onChange={(e) => setNewProjStyle(e.target.value)}
                  placeholder="Design Style"
                  className="w-full border border-[#181715]/20 bg-white px-3.5 py-2.5 text-xs"
                />
                <input
                  type="number"
                  value={newProjArea}
                  onChange={(e) => setNewProjArea(e.target.value)}
                  placeholder="Area (sq ft)"
                  className="w-full border border-[#181715]/20 bg-white px-3.5 py-2.5 text-xs"
                />
              </div>
              <textarea
                rows={3}
                value={newProjDesc}
                onChange={(e) => setNewProjDesc(e.target.value)}
                placeholder="Short architectural description"
                className="w-full border border-[#181715]/20 bg-white px-3.5 py-2.5 text-xs"
              />
              <div>
                <label className="inline-flex items-center gap-2 border border-[#181715]/25 bg-white px-4 py-2 text-xs cursor-pointer">
                  <Upload size={14} />
                  Upload Project Photograph
                  <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                </label>
                <p className="mt-1 text-[11px] text-[#4A4742]">Selected: {newProjImage}</p>
              </div>
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 bg-[#181715] py-3 text-xs uppercase tracking-[0.15em] text-[#F6F3EC] cursor-pointer"
              >
                <Plus size={14} />
                Publish Project
              </button>
            </form>

            <div className="space-y-3 lg:col-span-7">
              {projects.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between border border-[#181715]/12 bg-white p-4"
                >
                  <div className="flex items-center gap-4">
                    <img src={p.cover_image} alt={p.title} className="h-14 w-20 object-cover" />
                    <div>
                      <p className="font-medium text-sm">{p.title}</p>
                      <p className="text-xs text-[#4A4742]">
                        {p.category} · {p.location} · {p.area_sqft} sq ft
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteProject(p.id)}
                    className="p-2 text-red-700 hover:bg-red-50 cursor-pointer"
                    aria-label="Delete project"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TESTIMONIALS TAB */}
        {tab === 'testimonials' && (
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <form
              onSubmit={handleAddTestimonial}
              className="space-y-4 border border-[#181715]/12 bg-[#EFEAE0] p-6 lg:col-span-5"
            >
              <h3 className="font-serif-editorial text-2xl">Add Verified Client Review</h3>
              <input
                type="text"
                value={tName}
                onChange={(e) => setTName(e.target.value)}
                placeholder="Approved Client Display Name *"
                required
                className="w-full border border-[#181715]/20 bg-white px-3.5 py-2.5 text-xs"
              />
              <input
                type="text"
                value={tLoc}
                onChange={(e) => setTLoc(e.target.value)}
                placeholder="City / Locality *"
                required
                className="w-full border border-[#181715]/20 bg-white px-3.5 py-2.5 text-xs"
              />
              <input
                type="text"
                value={tCat}
                onChange={(e) => setTCat(e.target.value)}
                placeholder="Project Category *"
                required
                className="w-full border border-[#181715]/20 bg-white px-3.5 py-2.5 text-xs"
              />
              <textarea
                rows={4}
                value={tQuote}
                onChange={(e) => setTQuote(e.target.value)}
                placeholder="Verified client feedback *"
                required
                className="w-full border border-[#181715]/20 bg-white px-3.5 py-2.5 text-xs"
              />
              <button
                type="submit"
                className="w-full bg-[#181715] py-3 text-xs uppercase tracking-[0.15em] text-[#F6F3EC] cursor-pointer"
              >
                Publish Testimonial
              </button>
            </form>

            <div className="space-y-3 lg:col-span-7">
              {testimonials.length === 0 ? (
                <p className="border border-[#181715]/12 bg-white p-6 text-xs text-[#4A4742]">
                  No verified testimonials published yet.
                </p>
              ) : (
                testimonials.map((t) => (
                  <div
                    key={t.id}
                    className="flex items-start justify-between border border-[#181715]/12 bg-white p-4"
                  >
                    <div>
                      <p className="text-sm font-medium">{t.client_name} · {t.location}</p>
                      <p className="text-[11px] text-[#9C7A54]">{t.category}</p>
                      <p className="mt-2 text-xs text-[#4A4742]">“{t.quote}”</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteTestimonial(t.id)}
                      className="p-2 text-red-700 cursor-pointer"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* SERVICES TAB */}
        {tab === 'services' && (
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
            {services.map((s) => (
              <div key={s.id} className="border border-[#181715]/12 bg-white p-5">
                <p className="text-[10px] uppercase tracking-[0.15em] text-[#9C7A54]">{s.tagline}</p>
                <h4 className="mt-1 font-serif-editorial text-2xl">{s.title}</h4>
                <p className="mt-2 text-xs text-[#4A4742]">{s.description}</p>
              </div>
            ))}
          </div>
        )}

        {/* CONTENT TAB */}
        {tab === 'content' && (
          <form
            onSubmit={handleSaveContent}
            className="mt-8 max-w-xl space-y-4 border border-[#181715]/12 bg-[#EFEAE0] p-6"
          >
            <h3 className="font-serif-editorial text-2xl">Studio Contact & Site Content</h3>
            {Object.entries(siteContent).map(([key, val]) => (
              <div key={key}>
                <label className="block text-[10px] uppercase tracking-[0.16em] text-[#4A4742]">
                  {key.replace(/_/g, ' ')}
                </label>
                <input
                  type="text"
                  value={val}
                  onChange={(e) => setSiteContent((prev) => ({ ...prev, [key]: e.target.value }))}
                  className="mt-1 w-full border border-[#181715]/20 bg-white px-3.5 py-2 text-xs"
                />
              </div>
            ))}
            <button
              type="submit"
              className="bg-[#181715] px-6 py-2.5 text-xs uppercase tracking-[0.15em] text-[#F6F3EC] cursor-pointer"
            >
              Save Content
            </button>
          </form>
        )}
      </main>
    </div>
  );
}
