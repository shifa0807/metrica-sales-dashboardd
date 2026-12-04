
import { useMemo, useState } from 'react'
import {
  LayoutDashboard, ChartNoAxesCombined, ShoppingBag, Users, Package,
  Settings, Bell, Search, Download, CalendarDays, TrendingUp,
  IndianRupee, Menu, X, Moon, Sun, ChevronDown, Filter,
  FileText, FileSpreadsheet, ArrowUpRight, ArrowDownRight,
  CircleHelp, LogOut, Plus, SlidersHorizontal, Wallet,
  ShoppingCart, Boxes, Activity, CheckCircle2
} from 'lucide-react'
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, LineChart, Line, PieChart, Pie, Cell, Legend
} from 'recharts'
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'

const monthlyData = [
  { month: 'Jan', sales: 4200, revenue: 320000 },
  { month: 'Feb', sales: 5100, revenue: 390000 },
  { month: 'Mar', sales: 4600, revenue: 350000 },
  { month: 'Apr', sales: 6800, revenue: 510000 },
  { month: 'May', sales: 5900, revenue: 460000 },
  { month: 'Jun', sales: 7900, revenue: 620000 },
  { month: 'Jul', sales: 7100, revenue: 570000 },
  { month: 'Aug', sales: 8800, revenue: 690000 },
  { month: 'Sep', sales: 7600, revenue: 610000 },
  { month: 'Oct', sales: 9600, revenue: 750000 },
  { month: 'Nov', sales: 8900, revenue: 710000 },
  { month: 'Dec', sales: 11200, revenue: 890000 },
]

const categories = [
  { name: 'Electronics', value: 38, color: '#A64D63' },
  { name: 'Fashion', value: 27, color: '#D16F78' },
  { name: 'Home & Living', value: 20, color: '#E5A09B' },
  { name: 'Beauty', value: 15, color: '#713447' },
]

const initialOrders = [
  { id: 'ORD-1024', customer: 'Aarav Sharma', product: 'Wireless Headphones', date: '2026-12-03', amount: 4299, status: 'Completed', category: 'Electronics' },
  { id: 'ORD-1023', customer: 'Priya Mehta', product: 'Premium Handbag', date: '2026-12-03', amount: 2499, status: 'Pending', category: 'Fashion' },
  { id: 'ORD-1022', customer: 'Rohan Patel', product: 'Smart Watch', date: '2026-12-02', amount: 5999, status: 'Completed', category: 'Electronics' },
  { id: 'ORD-1021', customer: 'Ananya Rao', product: 'Skincare Set', date: '2026-12-02', amount: 1899, status: 'Processing', category: 'Beauty' },
  { id: 'ORD-1020', customer: 'Kabir Shah', product: 'Table Lamp', date: '2026-12-01', amount: 1499, status: 'Completed', category: 'Home & Living' },
  { id: 'ORD-1019', customer: 'Diya Joshi', product: 'Running Shoes', date: '2026-11-30', amount: 3299, status: 'Cancelled', category: 'Fashion' },
  { id: 'ORD-1018', customer: 'Ishaan Verma', product: 'Bluetooth Speaker', date: '2026-11-29', amount: 2799, status: 'Completed', category: 'Electronics' },
  { id: 'ORD-1017', customer: 'Meera Kulkarni', product: 'Face Serum', date: '2026-11-28', amount: 999, status: 'Processing', category: 'Beauty' },
]

const products = [
  { id: 'PRD-001', name: 'Wireless Headphones', category: 'Electronics', price: 4299, stock: 48, status: 'In Stock' },
  { id: 'PRD-002', name: 'Premium Handbag', category: 'Fashion', price: 2499, stock: 12, status: 'Low Stock' },
  { id: 'PRD-003', name: 'Smart Watch', category: 'Electronics', price: 5999, stock: 35, status: 'In Stock' },
  { id: 'PRD-004', name: 'Skincare Set', category: 'Beauty', price: 1899, stock: 0, status: 'Out of Stock' },
  { id: 'PRD-005', name: 'Table Lamp', category: 'Home & Living', price: 1499, stock: 27, status: 'In Stock' },
  { id: 'PRD-006', name: 'Running Shoes', category: 'Fashion', price: 3299, stock: 8, status: 'Low Stock' },
  { id: 'PRD-007', name: 'Bluetooth Speaker', category: 'Electronics', price: 2799, stock: 19, status: 'In Stock' },
  { id: 'PRD-008', name: 'Face Serum', category: 'Beauty', price: 999, stock: 0, status: 'Out of Stock' },
]

const customers = [
  { name: 'Aarav Sharma', email: 'aarav@example.com', orders: 12, spent: 28450, city: 'Mumbai' },
  { name: 'Priya Mehta', email: 'priya@example.com', orders: 8, spent: 19200, city: 'Pune' },
  { name: 'Rohan Patel', email: 'rohan@example.com', orders: 15, spent: 42600, city: 'Nashik' },
  { name: 'Ananya Rao', email: 'ananya@example.com', orders: 6, spent: 12800, city: 'Nagpur' },
  { name: 'Kabir Shah', email: 'kabir@example.com', orders: 9, spent: 21750, city: 'Mumbai' },
  { name: 'Diya Joshi', email: 'diya@example.com', orders: 5, spent: 9800, city: 'Pune' },
  { name: 'Ishaan Verma', email: 'ishaan@example.com', orders: 11, spent: 31200, city: 'Delhi' },
]

const money = (value) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value)

const navItems = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'analytics', label: 'Analytics', icon: ChartNoAxesCombined },
  { id: 'orders', label: 'Orders', icon: ShoppingBag },
  { id: 'products', label: 'Products', icon: Package },
  { id: 'customers', label: 'Customers', icon: Users },
]

function App() {
  const [page, setPage] = useState('overview')
  const [dark, setDark] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [period, setPeriod] = useState('12 months')
  const [orderSearch, setOrderSearch] = useState('')
  const [productSearch, setProductSearch] = useState('')
  const [customerSearch, setCustomerSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [orders, setOrders] = useState(initialOrders)

  const filteredOrders = useMemo(() => orders.filter((order) => {
    const query = orderSearch.toLowerCase()
    return (
      `${order.id} ${order.customer} ${order.product} ${order.category}`
        .toLowerCase().includes(query) &&
      (statusFilter === 'All' || order.status === statusFilter)
    )
  }), [orders, orderSearch, statusFilter])

  const filteredProducts = products.filter((product) =>
    `${product.id} ${product.name} ${product.category}`
      .toLowerCase().includes(productSearch.toLowerCase())
  )

  const filteredCustomers = customers.filter((customer) =>
    `${customer.name} ${customer.email} ${customer.city}`
      .toLowerCase().includes(customerSearch.toLowerCase())
  )

  const chartData = period === '1 month'
    ? monthlyData.slice(-1)
    : period === '3 months'
      ? monthlyData.slice(-3)
      : period === '6 months'
        ? monthlyData.slice(-6)
        : monthlyData

  const exportCSV = (filename, headers, rows) => {
    const csv = [headers, ...rows]
      .map((row) => row.map((item) =>
        `"${String(item ?? '').replaceAll('"', '""')}"`
      ).join(','))
      .join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = filename
    link.click()
    URL.revokeObjectURL(url)
  }

  const exportPDF = (title, headers, rows) => {
    const doc = new jsPDF()
    doc.setFontSize(19)
    doc.setTextColor(113, 52, 71)
    doc.text('METRICA', 14, 17)
    doc.setFontSize(11)
    doc.setTextColor(90, 60, 70)
    doc.text(title, 14, 27)
    doc.setFontSize(9)
    doc.text(`Generated: ${new Date().toLocaleDateString('en-IN')}`, 14, 34)
    autoTable(doc, {
      startY: 41,
      head: [headers],
      body: rows,
      theme: 'grid',
      headStyles: { fillColor: [113, 52, 71] },
      styles: { fontSize: 8, cellPadding: 3 },
    })
    doc.save(`metrica-${title.toLowerCase().replaceAll(' ', '-')}.pdf`)
  }

  const exportOrders = (format) => {
    const headers = ['Order ID', 'Customer', 'Product', 'Date', 'Amount', 'Status']
    const rows = filteredOrders.map((o) => [
      o.id, o.customer, o.product, o.date, o.amount, o.status
    ])
    format === 'pdf'
      ? exportPDF('Orders Report', headers, rows)
      : exportCSV('metrica-orders.csv', headers, rows)
  }

  const exportProducts = (format) => {
    const headers = ['Product ID', 'Product', 'Category', 'Price', 'Stock', 'Status']
    const rows = filteredProducts.map((p) => [
      p.id, p.name, p.category, p.price, p.stock, p.status
    ])
    format === 'pdf'
      ? exportPDF('Products Report', headers, rows)
      : exportCSV('metrica-products.csv', headers, rows)
  }

  const exportCustomers = (format) => {
    const headers = ['Customer', 'Email', 'Orders', 'Total Spent', 'City']
    const rows = filteredCustomers.map((c) => [
      c.name, c.email, c.orders, c.spent, c.city
    ])
    format === 'pdf'
      ? exportPDF('Customers Report', headers, rows)
      : exportCSV('metrica-customers.csv', headers, rows)
  }

  const updateStatus = (id, status) => {
    setOrders((current) => current.map((order) =>
      order.id === id ? { ...order, status } : order
    ))
  }

  const pageTitle = {
    overview: 'Overview',
    analytics: 'Analytics',
    orders: 'Orders',
    products: 'Products',
    customers: 'Customers',
    settings: 'Settings',
  }[page]

  const shell = dark
    ? 'bg-[#21151C] text-[#F8E8E9]'
    : 'bg-[#F1DDDA] text-[#482A35]'

  const card = dark
    ? 'bg-[#30212A] border-[#50323F]'
    : 'bg-[#FFF8F6] border-[#E5C2C0]'

  const muted = dark ? 'text-[#C6AAB2]' : 'text-[#8C6871]'

  const inputClass = `w-full rounded-xl border px-4 py-3 outline-none transition focus:ring-2 focus:ring-[#C66F78] ${
    dark
      ? 'bg-[#21151C] border-[#60404C] text-white placeholder:text-[#A98C95]'
      : 'bg-[#FFF8F6] border-[#E2BFC0] text-[#482A35] placeholder:text-[#A17D85]'
  }`

  const buttonClass = 'inline-flex items-center justify-center gap-2 rounded-xl bg-[#713447] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#A64D63]'

  const StatCard = ({ title, value, change, icon: Icon, positive = true }) => (
    <div className={`rounded-2xl border p-5 shadow-sm ${card}`}>
      <div className="flex items-center justify-between">
        <div className="rounded-xl bg-[#F1D5D4] p-3 text-[#713447]">
          <Icon size={21} />
        </div>
        <span className={`flex items-center gap-1 text-xs font-semibold ${positive ? 'text-[#56866A]' : 'text-[#C66F78]'}`}>
          {positive ? <ArrowUpRight size={15} /> : <ArrowDownRight size={15} />}
          {change}
        </span>
      </div>
      <p className={`mt-5 text-sm ${muted}`}>{title}</p>
      <h2 className="mt-1 text-2xl font-bold tracking-tight">{value}</h2>
    </div>
  )

  const SearchBox = ({ value, onChange, placeholder }) => (
    <div className="relative w-full md:max-w-sm">
      <Search className={`absolute left-4 top-1/2 -translate-y-1/2 ${muted}`} size={18} />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`${inputClass} pl-11`}
      />
    </div>
  )

  const ExportButtons = ({ onPDF, onCSV }) => (
    <div className="flex flex-wrap gap-2">
      <button onClick={onPDF} className={buttonClass}>
        <FileText size={16} /> PDF
      </button>
      <button onClick={onCSV} className={`${buttonClass} !bg-[#A64D63] hover:!bg-[#713447]`}>
        <FileSpreadsheet size={16} /> CSV
      </button>
    </div>
  )

  const Status = ({ value }) => {
    const style = value === 'Completed' || value === 'In Stock'
      ? 'bg-[#DCEBDD] text-[#356548]'
      : value === 'Pending' || value === 'Low Stock'
        ? 'bg-[#F8E6C9] text-[#95621D]'
        : value === 'Cancelled' || value === 'Out of Stock'
          ? 'bg-[#F5DADD] text-[#A13F52]'
          : 'bg-[#E7DDF0] text-[#694C82]'
    return <span className={`rounded-full px-3 py-1 text-xs font-semibold ${style}`}>{value}</span>
  }

  const TableWrap = ({ children }) => (
    <div className={`overflow-x-auto rounded-2xl border ${card}`}>
      {children}
    </div>
  )

  const thClass = `px-5 py-4 text-left text-xs font-bold uppercase tracking-wider ${muted}`
  const tdClass = 'px-5 py-4 text-sm whitespace-nowrap'

  const renderOrdersTable = () => (
    <TableWrap>
      <table className="w-full min-w-[760px]">
        <thead className={dark ? 'bg-[#3A2732]' : 'bg-[#F6E7E4]'}>
          <tr>
            {['Order ID', 'Customer', 'Product', 'Date', 'Amount', 'Status'].map((h) =>
              <th className={thClass} key={h}>{h}</th>
            )}
          </tr>
        </thead>
        <tbody>
          {filteredOrders.map((order) => (
            <tr key={order.id} className={`border-t ${dark ? 'border-[#50323F]' : 'border-[#EBD4D1]'}`}>
              <td className={`${tdClass} font-bold text-[#C66F78]`}>{order.id}</td>
              <td className={tdClass}>{order.customer}</td>
              <td className={tdClass}>{order.product}</td>
              <td className={tdClass}>{order.date}</td>
              <td className={`${tdClass} font-semibold`}>{money(order.amount)}</td>
              <td className={tdClass}>
                <select
                  value={order.status}
                  onChange={(e) => updateStatus(order.id, e.target.value)}
                  className={`rounded-lg border px-2 py-2 text-xs ${dark ? 'bg-[#21151C] border-[#60404C]' : 'bg-white border-[#E2BFC0]'}`}
                >
                  {['Completed', 'Pending', 'Processing', 'Cancelled'].map((s) =>
                    <option key={s}>{s}</option>
                  )}
                </select>
              </td>
            </tr>
          ))}
          {filteredOrders.length === 0 && (
            <tr><td colSpan="6" className={`${tdClass} py-10 text-center ${muted}`}>No orders found.</td></tr>
          )}
        </tbody>
      </table>
    </TableWrap>
  )

  const renderProductsTable = () => (
    <TableWrap>
      <table className="w-full min-w-[700px]">
        <thead className={dark ? 'bg-[#3A2732]' : 'bg-[#F6E7E4]'}>
          <tr>
            {['Product ID', 'Product', 'Category', 'Price', 'Stock', 'Status'].map((h) =>
              <th className={thClass} key={h}>{h}</th>
            )}
          </tr>
        </thead>
        <tbody>
          {filteredProducts.map((p) => (
            <tr key={p.id} className={`border-t ${dark ? 'border-[#50323F]' : 'border-[#EBD4D1]'}`}>
              <td className={`${tdClass} font-bold text-[#C66F78]`}>{p.id}</td>
              <td className={`${tdClass} font-semibold`}>{p.name}</td>
              <td className={tdClass}>{p.category}</td>
              <td className={tdClass}>{money(p.price)}</td>
              <td className={tdClass}>{p.stock}</td>
              <td className={tdClass}><Status value={p.status} /></td>
            </tr>
          ))}
          {filteredProducts.length === 0 && (
            <tr><td colSpan="6" className={`${tdClass} py-10 text-center ${muted}`}>No products found.</td></tr>
          )}
        </tbody>
      </table>
    </TableWrap>
  )

  const renderCustomersTable = () => (
    <TableWrap>
      <table className="w-full min-w-[650px]">
        <thead className={dark ? 'bg-[#3A2732]' : 'bg-[#F6E7E4]'}>
          <tr>
            {['Customer', 'Email', 'City', 'Orders', 'Total Spent'].map((h) =>
              <th className={thClass} key={h}>{h}</th>
            )}
          </tr>
        </thead>
        <tbody>
          {filteredCustomers.map((c) => (
            <tr key={c.email} className={`border-t ${dark ? 'border-[#50323F]' : 'border-[#EBD4D1]'}`}>
              <td className={`${tdClass} font-semibold`}>{c.name}</td>
              <td className={tdClass}>{c.email}</td>
              <td className={tdClass}>{c.city}</td>
              <td className={tdClass}>{c.orders}</td>
              <td className={`${tdClass} font-semibold`}>{money(c.spent)}</td>
            </tr>
          ))}
          {filteredCustomers.length === 0 && (
            <tr><td colSpan="5" className={`${tdClass} py-10 text-center ${muted}`}>No customers found.</td></tr>
          )}
        </tbody>
      </table>
    </TableWrap>
  )

  const chartCard = `rounded-2xl border p-5 shadow-sm ${card}`

  return (
    <div className={`min-h-screen ${shell}`}>
      {sidebarOpen && (
        <button
          aria-label="Close sidebar"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
        />
      )}

      <aside className={`fixed inset-y-0 left-0 z-40 flex w-[260px] flex-col bg-[#482333] text-white transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-7">
          <div>
            <h1 className="text-2xl font-black tracking-wide">METRICA<span className="text-[#E5A09B]">.</span></h1>
            <p className="mt-1 text-[10px] uppercase tracking-[3px] text-[#D5AEB6]">Sales Intelligence</p>
          </div>
          <button className="lg:hidden" onClick={() => setSidebarOpen(false)}><X /></button>
        </div>

        <div className="px-5 pt-8">
          <p className="mb-4 px-3 text-[10px] font-bold uppercase tracking-[2px] text-[#B995A0]">Workspace</p>
          <nav className="space-y-2">
            {navItems.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => { setPage(id); setSidebarOpen(false) }}
                className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                  page === id ? 'bg-[#A64D63] text-white shadow-lg' : 'text-[#E6CCD2] hover:bg-white/10'
                }`}
              >
                <Icon size={19} /> {label}
                {page === id && <span className="ml-auto h-2 w-2 rounded-full bg-[#F5D7D4]" />}
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-auto space-y-2 px-5 pb-7">
          <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[2px] text-[#B995A0]">Preferences</p>
          <button
            onClick={() => { setPage('settings'); setSidebarOpen(false) }}
            className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm transition ${page === 'settings' ? 'bg-[#A64D63]' : 'text-[#E6CCD2] hover:bg-white/10'}`}
          >
            <Settings size={19} /> Settings
          </button>
          <div className="flex items-center gap-3 rounded-xl bg-white/10 p-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D98F91] font-bold text-[#482333]">M</div>
            <div className="min-w-0">
              <p className="text-sm font-semibold">Metrica Admin</p>
              <p className="text-xs text-[#D5AEB6]">Administrator</p>
            </div>
          </div>
        </div>
      </aside>

      <main className="min-h-screen lg:ml-[260px]">
        <header className={`sticky top-0 z-20 flex items-center justify-between border-b px-5 py-4 backdrop-blur-xl md:px-8 ${dark ? 'border-[#50323F] bg-[#21151C]/90' : 'border-[#E5C2C0] bg-[#F1DDDA]/90'}`}>
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(true)} className="rounded-lg p-2 hover:bg-black/5 lg:hidden"><Menu /></button>
            <div>
              <h2 className="text-xl font-bold">{pageTitle}</h2>
              <p className={`mt-1 text-xs ${muted}`}>Welcome back! Here's your business snapshot.</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className={`hidden text-xs sm:block ${muted}`}>December 2026</span>
            <button className={`relative rounded-xl border p-2.5 ${dark ? 'border-[#60404C] bg-[#30212A]' : 'border-[#E2BFC0] bg-[#FFF8F6]'}`}>
              <Bell size={18} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#C66F78]" />
            </button>
          </div>
        </header>

        <div className="p-5 md:p-8">
          {page === 'overview' && (
            <div className="space-y-7">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <h2 className="text-2xl font-bold">Business overview</h2>
                  <p className={`mt-1 text-sm ${muted}`}>Track your sales performance at a glance.</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <select value={period} onChange={(e) => setPeriod(e.target.value)} className={`${inputClass} !w-auto`}>
                    {['1 month', '3 months', '6 months', '12 months'].map((p) => <option key={p}>{p}</option>)}
                  </select>
                  <button onClick={() => exportPDF('Sales Overview', ['Metric', 'Value'], [['Revenue', '₹68,40,000'], ['Orders', '1,284'], ['Customers', '846'], ['Sales', '8,450']])} className={buttonClass}>
                    <Download size={16} /> Report
                  </button>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard title="Total Revenue" value="₹68.4L" change="+12.8%" icon={IndianRupee} />
                <StatCard title="Total Orders" value="1,284" change="+8.2%" icon={ShoppingCart} />
                <StatCard title="Total Customers" value="846" change="+6.4%" icon={Users} />
                <StatCard title="Products Sold" value="8,450" change="+10.1%" icon={Boxes} />
              </div>

              <div className="grid gap-5 xl:grid-cols-3">
                <div className={`${chartCard} xl:col-span-2`}>
                  <div className="mb-6 flex items-center justify-between">
                    <div><h3 className="font-bold">Sales performance</h3><p className={`mt-1 text-xs ${muted}`}>Monthly product sales</p></div>
                    <span className="rounded-lg bg-[#F1D5D4] px-3 py-2 text-xs font-semibold text-[#713447]">2026</span>
                  </div>
                  <div className="h-[290px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={dark ? '#50323F' : '#EBD4D1'} />
                        <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: dark ? '#C6AAB2' : '#8C6871', fontSize: 12 }} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fill: dark ? '#C6AAB2' : '#8C6871', fontSize: 11 }} />
                        <Tooltip />
                        <Bar dataKey="sales" fill="#A64D63" radius={[7, 7, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className={chartCard}>
                  <h3 className="font-bold">Category distribution</h3>
                  <p className={`mt-1 text-xs ${muted}`}>Sales share by category</p>
                  <div className="h-[250px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={categories} dataKey="value" nameKey="name" innerRadius={62} outerRadius={95} paddingAngle={4}>
                          {categories.map((c) => <Cell key={c.name} fill={c.color} />)}
                        </Pie>
                        <Tooltip />
                        <Legend iconType="circle" wrapperStyle={{ fontSize: '11px' }} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              <div className={chartCard}>
                <div className="mb-5"><h3 className="font-bold">Recent orders</h3><p className={`mt-1 text-xs ${muted}`}>Latest transactions from your store</p></div>
                {renderOrdersTable()}
                <button onClick={() => setPage('orders')} className="mt-4 text-sm font-semibold text-[#C66F78] hover:underline">View all orders →</button>
              </div>
            </div>
          )}

          {page === 'analytics' && (
            <div className="space-y-7">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div><h2 className="text-2xl font-bold">Sales analytics</h2><p className={`mt-1 text-sm ${muted}`}>Understand trends and category performance.</p></div>
                <div className="flex flex-wrap gap-2">
                  <select value={period} onChange={(e) => setPeriod(e.target.value)} className={`${inputClass} !w-auto`}>
                    {['1 month', '3 months', '6 months', '12 months'].map((p) => <option key={p}>{p}</option>)}
                  </select>
                  <ExportButtons
                    onPDF={() => exportPDF('Analytics Report', ['Month', 'Sales', 'Revenue'], chartData.map((d) => [d.month, d.sales, d.revenue]))}
                    onCSV={() => exportCSV('metrica-analytics.csv', ['Month', 'Sales', 'Revenue'], chartData.map((d) => [d.month, d.sales, d.revenue]))}
                  />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <StatCard title="Revenue" value="₹68.4L" change="+12.8%" icon={Wallet} />
                <StatCard title="Sales volume" value="8,450" change="+10.1%" icon={TrendingUp} />
                <StatCard title="Average order" value="₹5,327" change="+4.6%" icon={Activity} />
              </div>
              <div className={chartCard}>
                <h3 className="font-bold">Monthly revenue trend</h3>
                <p className={`mt-1 text-xs ${muted}`}>Revenue movement throughout the year</p>
                <div className="mt-5 h-[340px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={dark ? '#50323F' : '#EBD4D1'} />
                      <XAxis dataKey="month" axisLine={false} tickLine={false} />
                      <YAxis axisLine={false} tickLine={false} />
                      <Tooltip formatter={(v) => money(v)} />
                      <Line type="monotone" dataKey="revenue" stroke="#C66F78" strokeWidth={4} dot={{ r: 5, fill: '#713447' }} activeDot={{ r: 7 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
              <div className="grid gap-5 lg:grid-cols-2">
                <div className={chartCard}>
                  <h3 className="font-bold">Sales by month</h3>
                  <div className="mt-5 h-[280px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={dark ? '#50323F' : '#EBD4D1'} />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="sales" fill="#A64D63" radius={[6, 6, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
                <div className={chartCard}>
                  <h3 className="font-bold">Product category share</h3>
                  <div className="mt-5 h-[280px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={categories} dataKey="value" nameKey="name" outerRadius={100} innerRadius={55} paddingAngle={4} label>
                          {categories.map((c) => <Cell key={c.name} fill={c.color} />)}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </div>
          )}

          {page === 'orders' && (
            <div className="space-y-6">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div><h2 className="text-2xl font-bold">Orders management</h2><p className={`mt-1 text-sm ${muted}`}>Search, filter and manage customer orders.</p></div>
                <ExportButtons onPDF={() => exportOrders('pdf')} onCSV={() => exportOrders('csv')} />
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <StatCard title="All orders" value="1,284" change="+8.2%" icon={ShoppingBag} />
                <StatCard title="Completed" value="1,108" change="+9.4%" icon={CheckCircle2} />
                <StatCard title="Pending" value="126" change="+2.1%" icon={Activity} />
              </div>
              <div className="flex flex-col gap-3 md:flex-row">
                <SearchBox value={orderSearch} onChange={setOrderSearch} placeholder="Search order, customer or product..." />
                <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className={`${inputClass} md:max-w-[200px]`}>
                  {['All', 'Completed', 'Pending', 'Processing', 'Cancelled'].map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>
              {renderOrdersTable()}
            </div>
          )}

          {page === 'products' && (
            <div className="space-y-6">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div><h2 className="text-2xl font-bold">Products</h2><p className={`mt-1 text-sm ${muted}`}>Search and monitor your product catalogue.</p></div>
                <ExportButtons onPDF={() => exportProducts('pdf')} onCSV={() => exportProducts('csv')} />
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <StatCard title="Total products" value="248" change="+12%" icon={Package} />
                <StatCard title="In stock" value="196" change="+8%" icon={Boxes} />
                <StatCard title="Low stock" value="32" change="Needs attention" icon={Filter} positive={false} />
              </div>
              <SearchBox value={productSearch} onChange={setProductSearch} placeholder="Search product name, ID or category..." />
              {renderProductsTable()}
            </div>
          )}

          {page === 'customers' && (
            <div className="space-y-6">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div><h2 className="text-2xl font-bold">Customers</h2><p className={`mt-1 text-sm ${muted}`}>Explore customer activity and spending.</p></div>
                <ExportButtons onPDF={() => exportCustomers('pdf')} onCSV={() => exportCustomers('csv')} />
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <StatCard title="Total customers" value="846" change="+6.4%" icon={Users} />
                <StatCard title="Returning customers" value="62%" change="+5.2%" icon={TrendingUp} />
                <StatCard title="Average spend" value="₹8,085" change="+3.8%" icon={Wallet} />
              </div>
              <SearchBox value={customerSearch} onChange={setCustomerSearch} placeholder="Search customer name, email or city..." />
              {renderCustomersTable()}
            </div>
          )}

          {page === 'settings' && (
            <div className="max-w-3xl space-y-6">
              <div><h2 className="text-2xl font-bold">Settings</h2><p className={`mt-1 text-sm ${muted}`}>Manage your dashboard preferences.</p></div>
              <div className={`rounded-2xl border p-6 ${card}`}>
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-[#F1D5D4] p-3 text-[#713447]"><Moon size={21} /></div>
                  <div><h3 className="font-bold">Appearance</h3><p className={`mt-1 text-sm ${muted}`}>Choose how Metrica looks on your device.</p></div>
                </div>
                <div className={`mt-6 flex items-center justify-between rounded-xl border p-4 ${dark ? 'border-[#60404C]' : 'border-[#E2BFC0]'}`}>
                  <div className="flex items-center gap-3">
                    {dark ? <Moon className="text-[#D98F91]" /> : <Sun className="text-[#C66F78]" />}
                    <div><p className="font-semibold">{dark ? 'Dark mode' : 'Light mode'}</p><p className={`text-xs ${muted}`}>Switch dashboard appearance</p></div>
                  </div>
                  <button
                    onClick={() => setDark(!dark)}
                    className={`relative h-7 w-14 rounded-full transition ${dark ? 'bg-[#A64D63]' : 'bg-[#D9B8B8]'}`}
                    aria-label="Toggle dark mode"
                  >
                    <span className={`absolute top-1 h-5 w-5 rounded-full bg-white transition-all ${dark ? 'left-8' : 'left-1'}`} />
                  </button>
                </div>
              </div>
              <div className={`rounded-2xl border p-6 ${card}`}>
                <h3 className="font-bold">Report preferences</h3>
                <p className={`mt-2 text-sm ${muted}`}>Download your filtered orders, products and customers in PDF or CSV format from their respective pages.</p>
              </div>
              <div className={`rounded-2xl border p-6 ${card}`}>
                <h3 className="font-bold">About Metrica</h3>
                <p className={`mt-2 text-sm ${muted}`}>Metrica is a sales intelligence dashboard built with React, Tailwind CSS and Recharts.</p>
                <p className={`mt-3 text-xs ${muted}`}>Version 1.0.0 · Sample demonstration data</p>
              </div>
            </div>
          )}

          <footer className={`mt-10 border-t pt-5 text-center text-xs ${dark ? 'border-[#50323F] text-[#A98C95]' : 'border-[#E5C2C0] text-[#8C6871]'}`}>
            © 2026 Metrica Sales Intelligence. All rights reserved.
          </footer>
        </div>
      </main>
    </div>
  )
}

export default App
