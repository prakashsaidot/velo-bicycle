/**
 * VELO COMMUTER - STORE OWNER ADMIN CONTROLLER (INR EDITION)
 * Real-time order database, payment status management (Online, COD, EMI, UPI),
 * service & appointment tracking, employee records (salary, phone, assigned cycle),
 * KPI revenue analytics, and printable packing slips.
 */

function formatINR(amount) {
  const num = Math.round(Number(amount) || 0);
  return '₹' + num.toLocaleString('en-IN');
}

// Initial Seed Orders (Indian Rupees, Indian Pincodes & +91 Phone Numbers)
const DEFAULT_SEED_ORDERS = [
  {
    id: 'VELO-849201',
    date: '2026-11-28 14:22',
    customer: {
      name: 'Maya Verma',
      email: 'maya.verma@citycyclist.in',
      phone: '+91 98204 51290',
      address: '14 Marine Drive, Nariman Point, Mumbai, Pincode 400021'
    },
    items: [
      {
        type: 'bike',
        name: 'Bespoke Urban Commuter (British Racing Green)',
        specs: 'Diamond Frame • Gates Carbon Belt • Drop Bars • Honey Leather Saddle • Dynamo Lighting',
        price: 95900
      },
      {
        type: 'accessory',
        name: 'AeroShield 20L Rolltop Commuter Pannier',
        price: 6999
      },
      {
        type: 'accessory',
        name: 'Harmonic Resonance Brass Bell',
        price: 2199
      }
    ],
    subtotal: 105098,
    discount: 10510,
    shipping: 0,
    total: 94588,
    paymode: 'online',
    paymodeLabel: 'Online Card (HDFC Visa •••• 9102)',
    paymentStatus: 'paid',
    fulfillmentStatus: 'tuning',
    notes: 'Rider requested 90mm stem installation before dispatch.'
  },
  {
    id: 'VELO-849188',
    date: '2026-11-28 11:05',
    customer: {
      name: 'Arjun Nair',
      email: 'arjun.nair@bengalururides.in',
      phone: '+91 98451 23890',
      address: '100 Feet Road, Indiranagar, Bengaluru, Pincode 560038'
    },
    items: [
      {
        type: 'bike',
        name: 'Bespoke Gravel Commuter (Matte Stealth)',
        specs: 'Gravel Geometry • Shimano Alfine 8-Spd • Flat Bars • Gel Comfort Saddle • Dual Racks',
        price: 112500
      },
      {
        type: 'accessory',
        name: 'ArmorLock Pro D-Lock + 1.2m Cable',
        price: 4899
      }
    ],
    subtotal: 117399,
    discount: 0,
    shipping: 0,
    total: 117399,
    paymode: 'cod',
    paymodeLabel: 'Cash on Delivery (Doorstep)',
    paymentStatus: 'pending',
    fulfillmentStatus: 'assembly',
    notes: 'Collect exact cash ₹1,17,399 upon courier delivery.'
  },
  {
    id: 'VELO-849154',
    date: '2026-11-27 18:40',
    customer: {
      name: 'Ananya Deshmukh',
      email: 'ananya.d@designworks.in',
      phone: '+91 97654 31089',
      address: 'Lane 7, Koregaon Park, Pune, Pincode 411001'
    },
    items: [
      {
        type: 'bike',
        name: 'Heritage Track Fixie (Celestial Cyan)',
        specs: 'Track Geometry • Single Speed 48x16 • Bullhorn Bars • Gumwall Aero Wheels',
        price: 54900
      },
      {
        type: 'accessory',
        name: 'Apex Aero Helmet with Magnetic Visor',
        price: 7999
      },
      {
        type: 'accessory',
        name: 'StormBuster Reflective Commuter Shell',
        price: 10999
      }
    ],
    subtotal: 73898,
    discount: 7390,
    shipping: 0,
    total: 66508,
    paymode: 'emi',
    paymodeLabel: '0% EMI (6 Mos @ ₹11,085/mo)',
    paymentStatus: 'paid',
    fulfillmentStatus: 'dispatched',
    notes: 'No-cost EMI active. Insured courier tracking dispatched.'
  },
  {
    id: 'VELO-849120',
    date: '2026-11-27 09:15',
    customer: {
      name: 'Rohan Malhotra',
      email: 'rohan@malhotra-arch.in',
      phone: '+91 99102 74512',
      address: 'B-24 Connaught Place, New Delhi, Pincode 110001'
    },
    items: [
      {
        type: 'accessory',
        name: 'LumenBeam 1000 Smart Headlight',
        price: 3999
      },
      {
        type: 'accessory',
        name: 'PulseGlow Brake-Sensing Radar Taillight',
        price: 3499
      },
      {
        type: 'accessory',
        name: 'TitanFold 100cm Hardened Link Lock',
        price: 6499
      },
      {
        type: 'accessory',
        name: 'Pocket Floor Pump with Gauge',
        price: 3199
      }
    ],
    subtotal: 17196,
    discount: 0,
    shipping: 0,
    total: 17196,
    paymode: 'upi',
    paymodeLabel: 'UPI (rohanm@okicici)',
    paymentStatus: 'paid',
    fulfillmentStatus: 'delivered',
    notes: 'UPI reference #UTR-992014 verified.'
  }
];

const DEFAULT_SEED_APPOINTMENTS = [
  {
    id: 'APT-1082',
    customer: 'Maya Verma',
    phone: '+91 98204 51290',
    bike: 'Bespoke Urban Commuter',
    service: '50-Point Commuter Tune-up & Safety Check',
    date: '2026-12-02',
    time: '10:00 AM',
    location: 'Mumbai Flagship (Bandra West, 400050)',
    status: 'confirmed'
  },
  {
    id: 'APT-1083',
    customer: 'Vikram Singhania',
    phone: '+91 98114 67230',
    bike: 'Alfine 8-Spd All-Road',
    service: 'Hydraulic Brake Bleed & Pad Replacement',
    date: '2026-12-03',
    time: '02:30 PM',
    location: 'New Delhi Studio (Connaught Place, 110001)',
    status: 'confirmed'
  },
  {
    id: 'APT-1084',
    customer: 'Arjun Nair',
    phone: '+91 98451 23890',
    bike: 'Custom Gravel Commuter',
    service: 'Gates Carbon Belt Drive Tensioning',
    date: '2026-12-05',
    time: '11:15 AM',
    location: 'Bengaluru Hub (Indiranagar, 560038)',
    status: 'in-service'
  }
];

const DEFAULT_SEED_EMPLOYEES = [
  {
    id: 'EMP-101',
    name: 'Aarav Sharma',
    role: 'Lead Frame & Assembly Mechanic',
    phone: '+91 98201 44510',
    salary: 58000,
    assignedCycle: 'Bespoke Urban Commuter (#VELO-849201)',
    status: 'working'
  },
  {
    id: 'EMP-102',
    name: 'Priya Nair',
    role: 'Gates Belt Drive Specialist',
    phone: '+91 98452 78123',
    salary: 52000,
    assignedCycle: 'Bespoke Gravel Commuter (#VELO-849188)',
    status: 'working'
  },
  {
    id: 'EMP-103',
    name: 'Rohan Deshmukh',
    role: 'Hydraulic Brake & Suspension Tech',
    phone: '+91 97650 88214',
    salary: 46000,
    assignedCycle: 'Alfine 8-Spd All-Road (#APT-1083)',
    status: 'quality-check'
  },
  {
    id: 'EMP-104',
    name: 'Kabir Patel',
    role: 'Wheel Truing & Dynamo Engineer',
    phone: '+91 98711 65432',
    salary: 45000,
    assignedCycle: 'Heritage Track Fixie (#VELO-849154)',
    status: 'completed'
  },
  {
    id: 'EMP-105',
    name: 'Sneha Kulkarni',
    role: 'Ergonomic Bike Fit Specialist',
    phone: '+91 99230 11984',
    salary: 54000,
    assignedCycle: 'Step-Through City Frame (#APT-1082)',
    status: 'working'
  }
];

class AdminPortal {
  constructor() {
    this.ordersStorageKey = 'velo_orders_database_in';
    this.appointmentsStorageKey = 'velo_service_appointments_in';
    this.employeesStorageKey = 'velo_employees_database_in';

    this.orders = this.loadOrders();
    this.appointments = this.loadAppointments();
    this.employees = this.loadEmployees();

    this.currentPayFilter = 'all';
    this.currentStatusFilter = 'all';
    this.searchQuery = '';

    this.ordersTableBody = document.getElementById('orders-table-body');
    this.appointmentsTableBody = document.getElementById('appointments-table-body');
    this.employeesTableBody = document.getElementById('employees-table-body');

    this.kpiRevenue = document.getElementById('kpi-revenue');
    this.kpiOrders = document.getElementById('kpi-orders');
    this.kpiCod = document.getElementById('kpi-cod');
    this.kpiPayroll = document.getElementById('kpi-payroll');
    this.kpiStaffSub = document.getElementById('kpi-staff-sub');

    this.slipModal = document.getElementById('admin-slip-modal');
    this.slipContent = document.getElementById('admin-slip-content');

    this.init();
  }

  init() {
    this.checkAuth();
    this.updateKPIs();
    this.renderOrders();
    this.renderAppointments();
    this.renderEmployees();
    this.attachEventListeners();
  }

  checkAuth() {
    if (localStorage.getItem('velo_admin_logged_in') !== 'true') {
      window.location.replace('login.html');
    }
  }

  loadOrders() {
    try {
      const data = localStorage.getItem(this.ordersStorageKey);
      if (data) {
        const parsed = JSON.parse(data);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.warn('Error reading orders database', e);
    }
    this.saveOrders(DEFAULT_SEED_ORDERS);
    return [...DEFAULT_SEED_ORDERS];
  }

  saveOrders(ordersList) {
    try {
      localStorage.setItem(this.ordersStorageKey, JSON.stringify(ordersList));
    } catch (e) {
      console.warn('Error saving orders database', e);
    }
  }

  loadAppointments() {
    try {
      const data = localStorage.getItem(this.appointmentsStorageKey);
      if (data) {
        const parsed = JSON.parse(data);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.warn('Error reading appointments', e);
    }
    this.saveAppointments(DEFAULT_SEED_APPOINTMENTS);
    return [...DEFAULT_SEED_APPOINTMENTS];
  }

  saveAppointments(list) {
    try {
      localStorage.setItem(this.appointmentsStorageKey, JSON.stringify(list));
    } catch (e) {
      console.warn('Error saving appointments', e);
    }
  }

  loadEmployees() {
    try {
      const data = localStorage.getItem(this.employeesStorageKey);
      if (data) {
        const parsed = JSON.parse(data);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.warn('Error reading employees database', e);
    }
    this.saveEmployees(DEFAULT_SEED_EMPLOYEES);
    return [...DEFAULT_SEED_EMPLOYEES];
  }

  saveEmployees(list) {
    try {
      localStorage.setItem(this.employeesStorageKey, JSON.stringify(list));
    } catch (e) {
      console.warn('Error saving employees database', e);
    }
  }

  updateKPIs() {
    let totalRevenue = 0;
    let pendingCod = 0;

    this.orders.forEach(ord => {
      if (ord.paymentStatus === 'paid') {
        totalRevenue += Number(ord.total) || 0;
      }
      if (ord.paymode === 'cod' && ord.paymentStatus === 'pending') {
        pendingCod += Number(ord.total) || 0;
      }
    });

    const totalPayroll = this.employees.reduce((sum, emp) => sum + (Number(emp.salary) || 0), 0);

    if (this.kpiRevenue) this.kpiRevenue.textContent = formatINR(totalRevenue);
    if (this.kpiOrders) this.kpiOrders.textContent = this.orders.length.toLocaleString('en-IN');
    if (this.kpiCod) this.kpiCod.textContent = formatINR(pendingCod);
    if (this.kpiPayroll) this.kpiPayroll.textContent = formatINR(totalPayroll);
    if (this.kpiStaffSub) this.kpiStaffSub.textContent = `${this.employees.length} active technicians on floor`;

    const navOrdersCount = document.getElementById('nav-orders-count');
    const navAptCount = document.getElementById('nav-appointments-count');
    const navEmpCount = document.getElementById('nav-employees-count');
    if (navOrdersCount) navOrdersCount.textContent = this.orders.length;
    if (navAptCount) navAptCount.textContent = this.appointments.length;
    if (navEmpCount) navEmpCount.textContent = this.employees.length;
  }

  renderOrders() {
    if (!this.ordersTableBody) return;

    const filtered = this.orders.filter(ord => {
      if (this.currentPayFilter !== 'all' && ord.paymode !== this.currentPayFilter) return false;
      if (this.currentStatusFilter !== 'all' && ord.paymentStatus !== this.currentStatusFilter) return false;
      if (this.searchQuery) {
        const q = this.searchQuery.toLowerCase();
        const matchId = ord.id.toLowerCase().includes(q);
        const matchName = ord.customer.name.toLowerCase().includes(q);
        const matchEmail = ord.customer.email.toLowerCase().includes(q);
        const matchAddr = (ord.customer.address || '').toLowerCase().includes(q);
        if (!matchId && !matchName && !matchEmail && !matchAddr) return false;
      }
      return true;
    });

    if (filtered.length === 0) {
      this.ordersTableBody.innerHTML = `
        <tr>
          <td colspan="7" style="text-align: center; padding: 40px; color: #94a3b8;">
            <i class="ri-inbox-line" style="font-size: 2.2rem; display: block; margin-bottom: 8px; color: #64748b;"></i>
            No orders found matching the selected filter criteria.
          </td>
        </tr>
      `;
      return;
    }

    this.ordersTableBody.innerHTML = filtered.map(ord => {
      const paymodeIcons = {
        online: '<i class="ri-bank-card-line"></i> Online',
        cod: '<i class="ri-money-rupee-circle-line"></i> COD',
        emi: '<i class="ri-percent-line"></i> 0% EMI',
        upi: '<i class="ri-qr-code-line"></i> UPI/Bank'
      };

      const itemsListHtml = ord.items.map(it => {
        if (it.type === 'bike') {
          return `<span class="bike-tag"><i class="ri-riding-line"></i> ${it.name}</span><small style="color:#94a3b8; font-size:0.75rem;">${it.specs || ''}</small>`;
        }
        return `<div>• ${it.name} (${formatINR(it.price)})</div>`;
      }).join('');

      return `
        <tr data-order-id="${ord.id}">
          <td>
            <span class="order-id-badge">${ord.id}</span>
            <div style="font-size: 0.75rem; color: #94a3b8; margin-top: 4px;">${ord.date}</div>
          </td>
          <td>
            <span class="customer-name">${ord.customer.name}</span>
            <span class="customer-email">${ord.customer.email} • ${ord.customer.phone || ''}</span>
            <div style="font-size: 0.72rem; color: #64748b; margin-top: 2px;">${ord.customer.address}</div>
          </td>
          <td>
            <div class="order-items-snippet">${itemsListHtml}</div>
          </td>
          <td>
            <div style="font-family: 'Outfit'; font-weight: 800; font-size: 1.05rem;">${formatINR(ord.total)}</div>
            <div style="margin-top: 4px;">
              <span class="paymode-badge ${ord.paymode}">${paymodeIcons[ord.paymode] || ord.paymode}</span>
            </div>
            <div style="font-size: 0.72rem; color: #94a3b8; margin-top: 2px;">${ord.paymodeLabel || ''}</div>
          </td>
          <td>
            <select class="status-pill-select status-${ord.paymentStatus}" data-action="change-payment-status" data-order-id="${ord.id}">
              <option value="paid" ${ord.paymentStatus === 'paid' ? 'selected' : ''}>✓ Paid</option>
              <option value="pending" ${ord.paymentStatus === 'pending' ? 'selected' : ''}>⏳ Pending</option>
              <option value="refunded" ${ord.paymentStatus === 'refunded' ? 'selected' : ''}>✕ Refunded</option>
            </select>
            ${ord.paymode === 'cod' && ord.paymentStatus === 'pending' ? `
              <button type="button" class="btn-quick-collect" data-action="mark-cod-collected" data-order-id="${ord.id}">
                <i class="ri-hand-coin-line"></i> Mark Cash Collected
              </button>
            ` : ''}
          </td>
          <td>
            <select class="status-pill-select status-${ord.fulfillmentStatus}" data-action="change-fulfillment-status" data-order-id="${ord.id}">
              <option value="assembly" ${ord.fulfillmentStatus === 'assembly' ? 'selected' : ''}>⚙ Assembly</option>
              <option value="tuning" ${ord.fulfillmentStatus === 'tuning' ? 'selected' : ''}>🔧 Tuning &amp; QC</option>
              <option value="dispatched" ${ord.fulfillmentStatus === 'dispatched' ? 'selected' : ''}>🚚 Dispatched</option>
              <option value="delivered" ${ord.fulfillmentStatus === 'delivered' ? 'selected' : ''}>✓ Delivered</option>
            </select>
          </td>
          <td>
            <div class="table-actions">
              <button type="button" class="btn-icon-action" title="View Packing Slip / Invoice" data-action="view-slip" data-order-id="${ord.id}">
                <i class="ri-file-text-line"></i>
              </button>
              <button type="button" class="btn-icon-action danger" title="Delete Order Record" data-action="delete-order" data-order-id="${ord.id}">
                <i class="ri-delete-bin-line"></i>
              </button>
            </div>
          </td>
        </tr>
      `;
    }).join('');
  }

  renderAppointments() {
    if (!this.appointmentsTableBody) return;

    if (this.appointments.length === 0) {
      this.appointmentsTableBody.innerHTML = `
        <tr>
          <td colspan="6" style="text-align:center; padding: 25px; color: #94a3b8;">No service &amp; appointment bookings scheduled yet.</td>
        </tr>
      `;
      return;
    }

    this.appointmentsTableBody.innerHTML = this.appointments.map(apt => `
      <tr data-apt-id="${apt.id}">
        <td><span class="order-id-badge" style="background:rgba(6,182,212,0.1); color:#06b6d4;">${apt.id}</span></td>
        <td>
          <div style="font-weight:700; color:#fff;">${apt.customer}</div>
          <div style="font-size:0.75rem; color:#94a3b8;">${apt.phone}</div>
        </td>
        <td>
          <div style="font-weight:600; color:#cbd5e1;">${apt.service}</div>
          <div style="font-size:0.75rem; color:#10b981;">Cycle: ${apt.bike}</div>
        </td>
        <td>
          <div style="color:#fff;"><i class="ri-calendar-line"></i> ${apt.date}</div>
          <div style="font-size:0.75rem; color:#94a3b8;"><i class="ri-time-line"></i> ${apt.time}</div>
        </td>
        <td><span style="font-size:0.8rem; color:#cbd5e1;"><i class="ri-map-pin-line"></i> ${apt.location}</span></td>
        <td>
          <select class="status-pill-select status-${apt.status === 'confirmed' ? 'paid' : apt.status === 'in-service' ? 'tuning' : 'delivered'}" data-action="change-apt-status" data-apt-id="${apt.id}">
            <option value="confirmed" ${apt.status === 'confirmed' ? 'selected' : ''}>Confirmed</option>
            <option value="in-service" ${apt.status === 'in-service' ? 'selected' : ''}>In Service</option>
            <option value="completed" ${apt.status === 'completed' ? 'selected' : ''}>Completed</option>
          </select>
        </td>
      </tr>
    `).join('');
  }

  renderEmployees() {
    if (!this.employeesTableBody) return;

    const cycleOptions = [
      'Bespoke Urban Commuter (#VELO-849201)',
      'Bespoke Gravel Commuter (#VELO-849188)',
      'Heritage Track Fixie (#VELO-849154)',
      'Step-Through City Frame (#APT-1082)',
      'Alfine 8-Spd All-Road (#APT-1083)',
      'Bench Available (Unassigned)'
    ];

    this.employeesTableBody.innerHTML = this.employees.map(emp => {
      const optionsHtml = cycleOptions.map(c => `<option value="${c}" ${emp.assignedCycle === c ? 'selected' : ''}>${c}</option>`).join('');
      const extraOption = !cycleOptions.includes(emp.assignedCycle) ? `<option value="${emp.assignedCycle}" selected>${emp.assignedCycle}</option>` : '';

      return `
        <tr data-emp-id="${emp.id}">
          <td><span class="order-id-badge" style="background:rgba(139,92,246,0.12); color:#a78bfa;">${emp.id}</span></td>
          <td>
            <div style="font-weight:700; color:#fff;">${emp.name}</div>
            <div style="font-size:0.75rem; color:#94a3b8;">${emp.role}</div>
          </td>
          <td>
            <span style="font-family:'Outfit'; font-weight:600; color:#cbd5e1;"><i class="ri-phone-line" style="color:#10b981;"></i> ${emp.phone}</span>
          </td>
          <td>
            <span style="font-family:'Outfit'; font-weight:800; font-size:1rem; color:#10b981;">${formatINR(emp.salary)}</span>
            <span style="font-size:0.72rem; color:#94a3b8; display:block;">/ month</span>
          </td>
          <td>
            <select class="filter-select" style="max-width:280px; width:100%; font-size:0.8rem;" data-action="change-emp-cycle" data-emp-id="${emp.id}">
              ${extraOption}${optionsHtml}
            </select>
          </td>
          <td>
            <select class="status-pill-select status-${emp.status === 'working' ? 'assembly' : emp.status === 'quality-check' ? 'tuning' : 'delivered'}" data-action="change-emp-status" data-emp-id="${emp.id}">
              <option value="working" ${emp.status === 'working' ? 'selected' : ''}>⚙ On Bench</option>
              <option value="quality-check" ${emp.status === 'quality-check' ? 'selected' : ''}>🔧 Quality Check</option>
              <option value="completed" ${emp.status === 'completed' ? 'selected' : ''}>✓ Completed</option>
            </select>
          </td>
        </tr>
      `;
    }).join('');
  }

  attachEventListeners() {
    const payFilterSelect = document.getElementById('filter-paymode');
    if (payFilterSelect) {
      payFilterSelect.addEventListener('change', (e) => {
        this.currentPayFilter = e.target.value;
        this.renderOrders();
      });
    }

    const statusFilterSelect = document.getElementById('filter-status');
    if (statusFilterSelect) {
      statusFilterSelect.addEventListener('change', (e) => {
        this.currentStatusFilter = e.target.value;
        this.renderOrders();
      });
    }

    const searchInput = document.getElementById('admin-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.searchQuery = e.target.value.trim();
        this.renderOrders();
      });
    }

    if (this.ordersTableBody) {
      this.ordersTableBody.addEventListener('change', (e) => {
        const target = e.target;
        const orderId = target.getAttribute('data-order-id');
        if (!orderId) return;

        if (target.getAttribute('data-action') === 'change-payment-status') {
          this.updateOrderPaymentStatus(orderId, target.value);
        } else if (target.getAttribute('data-action') === 'change-fulfillment-status') {
          this.updateOrderFulfillmentStatus(orderId, target.value);
        }
      });

      this.ordersTableBody.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-action]');
        if (!btn) return;
        const action = btn.getAttribute('data-action');
        const orderId = btn.getAttribute('data-order-id');

        if (action === 'mark-cod-collected') {
          this.markCodCollected(orderId);
        } else if (action === 'view-slip') {
          this.showPackingSlip(orderId);
        } else if (action === 'delete-order') {
          this.deleteOrder(orderId);
        }
      });
    }

    if (this.appointmentsTableBody) {
      this.appointmentsTableBody.addEventListener('change', (e) => {
        const target = e.target;
        if (target.getAttribute('data-action') === 'change-apt-status') {
          this.updateAppointmentStatus(target.getAttribute('data-apt-id'), target.value);
        }
      });
    }

    if (this.employeesTableBody) {
      this.employeesTableBody.addEventListener('change', (e) => {
        const target = e.target;
        const empId = target.getAttribute('data-emp-id');
        if (!empId) return;
        const emp = this.employees.find(x => x.id === empId);
        if (!emp) return;

        if (target.getAttribute('data-action') === 'change-emp-cycle') {
          emp.assignedCycle = target.value;
          this.saveEmployees(this.employees);
          this.showAdminToast(`Assigned ${emp.name} to ${emp.assignedCycle}`, 'info');
        } else if (target.getAttribute('data-action') === 'change-emp-status') {
          emp.status = target.value;
          this.saveEmployees(this.employees);
          this.renderEmployees();
          this.showAdminToast(`${emp.name} status updated to ${emp.status}`, 'success');
        }
      });
    }

    const btnCloseModal = document.getElementById('btn-close-slip-modal');
    if (btnCloseModal && this.slipModal) {
      btnCloseModal.addEventListener('click', () => {
        this.slipModal.classList.remove('active');
      });
    }

    const btnLogout = document.getElementById('btn-admin-logout');
    if (btnLogout) {
      btnLogout.addEventListener('click', () => {
        localStorage.removeItem('velo_admin_logged_in');
        window.location.href = 'login.html';
      });
    }
  }

  updateOrderPaymentStatus(orderId, newStatus) {
    const order = this.orders.find(o => o.id === orderId);
    if (!order) return;
    order.paymentStatus = newStatus;
    this.saveOrders(this.orders);
    this.updateKPIs();
    this.renderOrders();
    this.showAdminToast(`Order ${orderId} payment status updated to: ${newStatus.toUpperCase()}`, 'success');
  }

  updateOrderFulfillmentStatus(orderId, newStatus) {
    const order = this.orders.find(o => o.id === orderId);
    if (!order) return;
    order.fulfillmentStatus = newStatus;
    this.saveOrders(this.orders);
    this.updateKPIs();
    this.renderOrders();
    this.showAdminToast(`Order ${orderId} fulfillment updated to: ${newStatus.toUpperCase()}`, 'info');
  }

  markCodCollected(orderId) {
    const order = this.orders.find(o => o.id === orderId);
    if (!order) return;
    order.paymentStatus = 'paid';
    order.notes = (order.notes || '') + ' [Cash Collected & Verified at Doorstep]';
    this.saveOrders(this.orders);
    this.updateKPIs();
    this.renderOrders();
    this.showAdminToast(`Cash of ${formatINR(order.total)} marked as COLLECTED for ${orderId}`, 'success');
  }

  deleteOrder(orderId) {
    if (!confirm(`Are you sure you want to remove order record ${orderId}?`)) return;
    this.orders = this.orders.filter(o => o.id !== orderId);
    this.saveOrders(this.orders);
    this.updateKPIs();
    this.renderOrders();
    this.showAdminToast(`Order ${orderId} removed.`, 'warning');
  }

  updateAppointmentStatus(aptId, newStatus) {
    const apt = this.appointments.find(a => a.id === aptId);
    if (!apt) return;
    apt.status = newStatus;
    this.saveAppointments(this.appointments);
    this.renderAppointments();
    this.showAdminToast(`Appointment ${aptId} status set to: ${newStatus}`, 'info');
  }

  showPackingSlip(orderId) {
    const order = this.orders.find(o => o.id === orderId);
    if (!order || !this.slipContent || !this.slipModal) return;

    this.slipContent.innerHTML = `
      <div style="border-bottom: 2px solid rgba(255,255,255,0.1); padding-bottom: 20px; margin-bottom: 20px; display:flex; justify-content:space-between; align-items:flex-start;">
        <div>
          <h2 style="font-family:'Outfit'; font-size:1.6rem; margin:0; color:#fff;">VELO COMMUTER INDIA</h2>
          <div style="color:#10b981; font-weight:700; font-size:0.85rem;">ASSEMBLY PACKING SLIP &amp; GST INVOICE</div>
          <div style="color:#94a3b8; font-size:0.8rem; margin-top:4px;">Order Date: ${order.date}</div>
        </div>
        <div style="text-align:right;">
          <div style="font-family:'Outfit'; font-size:1.4rem; font-weight:800; color:#10b981;">${order.id}</div>
          <div class="paymode-badge ${order.paymode}" style="margin-top:4px;">${order.paymode.toUpperCase()}</div>
        </div>
      </div>

      <div style="display:grid; grid-template-columns: 1fr 1fr; gap:20px; margin-bottom:24px; font-size:0.85rem;">
        <div style="background:rgba(255,255,255,0.02); padding:16px; border-radius:10px; border:1px solid rgba(255,255,255,0.06);">
          <div style="font-weight:700; color:#fff; margin-bottom:6px;">CUSTOMER &amp; SHIPPING:</div>
          <div style="font-size:1rem; font-weight:700; color:#10b981;">${order.customer.name}</div>
          <div style="color:#cbd5e1;">${order.customer.email}</div>
          <div style="color:#cbd5e1;">${order.customer.phone || '+91 98204 51290'}</div>
          <div style="color:#94a3b8; margin-top:6px;">${order.customer.address}</div>
        </div>

        <div style="background:rgba(255,255,255,0.02); padding:16px; border-radius:10px; border:1px solid rgba(255,255,255,0.06);">
          <div style="font-weight:700; color:#fff; margin-bottom:6px;">ORDER &amp; PAYMENT STATUS:</div>
          <div><strong>Payment Mode:</strong> ${order.paymodeLabel}</div>
          <div><strong>Payment Status:</strong> <span style="text-transform:uppercase; font-weight:700; color:${order.paymentStatus === 'paid' ? '#10b981' : '#f59e0b'};">${order.paymentStatus}</span></div>
          <div><strong>Fulfillment:</strong> <span style="text-transform:uppercase; font-weight:700; color:#06b6d4;">${order.fulfillmentStatus}</span></div>
          ${order.notes ? `<div style="margin-top:6px; color:#f59e0b; font-size:0.78rem;"><strong>Notes:</strong> ${order.notes}</div>` : ''}
        </div>
      </div>

      <div style="margin-bottom:24px;">
        <div style="font-weight:700; color:#fff; margin-bottom:10px; font-size:0.9rem;">ITEMIZED BUILD &amp; GEAR:</div>
        <table style="width:100%; border-collapse:collapse; font-size:0.85rem;">
          <thead>
            <tr style="border-bottom:1px solid rgba(255,255,255,0.1); color:#94a3b8; text-align:left;">
              <th style="padding:8px 0;">Item Description</th>
              <th style="padding:8px 0; text-align:right;">Amount</th>
            </tr>
          </thead>
          <tbody>
            ${order.items.map(it => `
              <tr style="border-bottom:1px solid rgba(255,255,255,0.04);">
                <td style="padding:10px 0;">
                  <div style="font-weight:700; color:#fff;">${it.name}</div>
                  ${it.specs ? `<div style="font-size:0.75rem; color:#94a3b8;">${it.specs}</div>` : ''}
                </td>
                <td style="padding:10px 0; text-align:right; font-weight:600; color:#cbd5e1;">${formatINR(it.price)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>

      <div style="border-top:2px solid rgba(255,255,255,0.1); padding-top:14px; text-align:right; font-size:0.9rem;">
        <div style="display:flex; justify-content:space-between; margin-bottom:4px; color:#94a3b8;">
          <span>Subtotal</span><span>${formatINR(order.subtotal)}</span>
        </div>
        ${order.discount > 0 ? `
          <div style="display:flex; justify-content:space-between; margin-bottom:4px; color:#10b981;">
            <span>Discount (COMMUTE10)</span><span>-${formatINR(order.discount)}</span>
          </div>
        ` : ''}
        <div style="display:flex; justify-content:space-between; margin-bottom:8px; color:#94a3b8;">
          <span>Insured Courier Shipping</span><span>FREE</span>
        </div>
        <div style="display:flex; justify-content:space-between; font-size:1.25rem; font-weight:800; color:#fff; font-family:'Outfit'; border-top:1px dashed rgba(255,255,255,0.1); padding-top:8px;">
          <span>Total (Incl. GST)</span><span style="color:#10b981;">${formatINR(order.total)}</span>
        </div>
      </div>

      <div style="margin-top:24px; display:flex; justify-content:flex-end; gap:10px;">
        <button type="button" class="btn-action-pill" onclick="window.print()">
          <i class="ri-printer-line"></i> Print Packing Slip
        </button>
      </div>
    `;

    this.slipModal.classList.add('active');
  }

  showAdminToast(msg, type = 'info') {
    let container = document.getElementById('admin-toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'admin-toast-container';
      container.style.cssText = 'position:fixed; bottom:24px; right:24px; z-index:9999; display:flex; flex-direction:column; gap:8px;';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    const colors = {
      success: 'background:rgba(16,185,129,0.95); color:#0b0f14;',
      warning: 'background:rgba(245,158,11,0.95); color:#0b0f14;',
      info: 'background:rgba(6,182,212,0.95); color:#0b0f14;'
    };
    toast.style.cssText = `${colors[type] || colors.info} padding:12px 18px; border-radius:10px; font-weight:700; font-size:0.85rem; box-shadow:0 10px 30px rgba(0,0,0,0.4); display:flex; align-items:center; gap:8px; transition:all 0.3s ease;`;
    toast.innerHTML = `<i class="ri-checkbox-circle-fill"></i> <span>${msg}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  }
}

window.registerNewOrderToAdmin = function(orderData) {
  try {
    const raw = localStorage.getItem('velo_orders_database_in');
    const currentOrders = raw ? JSON.parse(raw) : [...DEFAULT_SEED_ORDERS];
    currentOrders.unshift(orderData);
    localStorage.setItem('velo_orders_database_in', JSON.stringify(currentOrders));
  } catch (e) {
    console.warn('Error recording order to admin database', e);
  }
};

window.registerNewAppointmentToAdmin = function(aptData) {
  try {
    const raw = localStorage.getItem('velo_service_appointments_in');
    const currentApts = raw ? JSON.parse(raw) : [...DEFAULT_SEED_APPOINTMENTS];
    currentApts.unshift(aptData);
    localStorage.setItem('velo_service_appointments_in', JSON.stringify(currentApts));
  } catch (e) {
    console.warn('Error recording appointment to admin database', e);
  }
};

document.addEventListener('DOMContentLoaded', () => {
  if (document.body.classList.contains('admin-body')) {
    window.adminPortal = new AdminPortal();
  }
});
