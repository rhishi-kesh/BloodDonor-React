import { useEffect, useMemo, useState } from 'react';
import logo from '../assets/logo.png';
import { EMPTY_FILTERS } from '../components/constants.js';

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch (error) {
    console.error(`স্থানীয় তথ্য পড়া যায়নি (${key})`, error);
    return fallback;
  }
}

export function useBloodDonorApp() {

  const [page, setPage] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [modal, setModal] = useState("");
  const [toast, setToast] = useState("");
  const [faqOpen, setFaqOpen] = useState(0);
  const [guestUpazila, setGuestUpazila] = useState("");
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [requestFilters, setRequestFilters] = useState(EMPTY_FILTERS);
  const [profileEdit, setProfileEdit] = useState(false);
  const [storageWarning, setStorageWarning] = useState("");
  const [users, setUsers] = useState(() => readStorage("rokto-users", []));
  const [requests, setRequests] = useState(() =>
    readStorage("rokto-requests", []),
  );
  const [reports, setReports] = useState(() =>
    readStorage("rokto-reports", []),
  );
  const [reportTarget, setReportTarget] = useState(null);
  const [currentUser, setCurrentUser] = useState(() =>
    readStorage("rokto-current-user", null),
  );

  useEffect(() => {
    const favicon = document.querySelector('link[rel="icon"]');
    if (favicon) {
      favicon.href = logo;
      favicon.type = "image/jpeg";
    }
  }, []);

  useEffect(() => {
    let warningTimer;
    try {
      localStorage.setItem("rokto-users", JSON.stringify(users));
      localStorage.setItem("rokto-requests", JSON.stringify(requests));
      localStorage.setItem("rokto-reports", JSON.stringify(reports));
      if (currentUser?.remember)
        localStorage.setItem("rokto-current-user", JSON.stringify(currentUser));
      else localStorage.removeItem("rokto-current-user");
    } catch (error) {
      console.error("স্থানীয় তথ্য সংরক্ষণ করা যায়নি", error);
      warningTimer = window.setTimeout(
        () => setStorageWarning("আপনার ব্রাউজারে তথ্য সংরক্ষণ করা যাচ্ছে না।"),
        0,
      );
    }
    return () => window.clearTimeout(warningTimer);
  }, [users, requests, reports, currentUser]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(""), 3600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const donors = useMemo(() => users.filter((user) => user.available), [users]);
  const activeRequests = useMemo(
    () => requests.filter((request) => request.status === "active"),
    [requests],
  );
  const stats = [
    {
      label: "নিবন্ধিত সদস্য",
      value: users.length,
      icon: "users",
      color: "red",
    },
    {
      label: "সক্রিয় রক্তদাতা",
      value: donors.length,
      icon: "heart",
      color: "green",
    },
    {
      label: "মোট রক্তের আবেদন",
      value: requests.length,
      icon: "hospital",
      color: "gold",
    },
    {
      label: "চলমান আবেদন",
      value: activeRequests.length,
      icon: "clock",
      color: "red",
    },
    {
      label: "সম্পন্ন আবেদন",
      value: requests.filter((request) => request.status === "found").length,
      icon: "check",
      color: "blue",
    },
  ];
  const filteredDonors = donors
    .filter(
      (donor) =>
        (!filters.bloodGroup || donor.bloodGroup === filters.bloodGroup) &&
        (!filters.division || donor.division === filters.division) &&
        (!filters.district ||
          donor.district
            ?.toLowerCase()
            .includes(filters.district.toLowerCase())) &&
        (!filters.upazila ||
          donor.upazila?.toLowerCase().includes(filters.upazila.toLowerCase())),
    )
    .sort((first, second) => {
      const rank = (donor) => {
        if (
          filters.upazila &&
          donor.upazila?.toLowerCase() === filters.upazila.toLowerCase()
        )
          return 0;
        if (
          filters.district &&
          donor.district?.toLowerCase() === filters.district.toLowerCase()
        )
          return 1;
        if (filters.division && donor.division === filters.division) return 2;
        return 3;
      };
      return rank(first) - rank(second);
    });
  const filteredRequests = activeRequests.filter(
    (request) =>
      (!requestFilters.bloodGroup ||
        request.bloodGroup === requestFilters.bloodGroup) &&
      (!requestFilters.division ||
        request.division === requestFilters.division) &&
      (!requestFilters.district ||
        request.district
          ?.toLowerCase()
          .includes(requestFilters.district.toLowerCase())) &&
      (!requestFilters.upazila ||
        request.upazila
          ?.toLowerCase()
          .includes(requestFilters.upazila.toLowerCase())),
  );
  const myRequests = requests.filter(
    (request) => request.ownerId === currentUser?.id,
  );
  const areaUpazila = currentUser?.upazila || guestUpazila;
  const myAreaRequests = activeRequests.filter(
    (request) => areaUpazila && request.upazila === areaUpazila,
  );

  function navigate(nextPage) {
    setPage(nextPage);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function showToast(message) {
    setToast(message);
  }

  function closeModal() {
    setModal("");
    setReportTarget(null);
  }

  function updateUser(updates) {
    if (!currentUser) return;
    const updatedUser = { ...currentUser, ...updates };
    setCurrentUser(updatedUser);
    setUsers((existing) =>
      existing.map((user) => (user.id === updatedUser.id ? updatedUser : user)),
    );
  }

  function becomeDonor() {
    if (!currentUser) {
      setModal("register");
      return;
    }
    updateUser({ available: true });
    navigate("dashboard");
    showToast("আপনি এখন রক্তদানে আগ্রহী হিসেবে যুক্ত হয়েছেন।");
  }

  function openReport(type, target) {
    const label = type === "donor" ? target.name : target.patientName;
    setReportTarget({ type, targetId: target.id, label });
    if (!currentUser) {
      setModal("login");
      showToast("রিপোর্ট করতে প্রথমে লগইন করুন।");
      return;
    }
    setModal("report");
  }

  function submitReport(event) {
    event.preventDefault();
    if (!currentUser || !reportTarget) {
      setModal("login");
      showToast("রিপোর্ট করতে প্রথমে লগইন করুন।");
      return;
    }
    const reportType =
      reportTarget.type === "donor" ? "donner" : "blood_request";
    if (
      reports.some(
        (report) =>
          report.userId === currentUser.id &&
          report.type === reportType &&
          report.targetId === reportTarget.targetId,
      )
    ) {
      setReportTarget(null);
      setModal("");
      showToast("আপনি এই বিষয়টি আগেই রিপোর্ট করেছেন।");
      return;
    }
    const form = new FormData(event.currentTarget);
    setReports((existing) => [
      {
        id: crypto.randomUUID(),
        userId: currentUser.id,
        type: reportType,
        targetId: reportTarget.targetId,
        description: String(form.get("description")).trim(),
        createdAt: new Date().toISOString(),
      },
      ...existing,
    ]);
    setReportTarget(null);
    setModal("");
    showToast("আপনার রিপোর্টটি জমা হয়েছে।");
  }

  function submitRegistration(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const password = form.get("password");
    if (password !== form.get("confirmPassword")) {
      showToast("পাসওয়ার্ড দুটি মিলছে না।");
      return;
    }
    const email = String(form.get("email")).trim().toLowerCase();
    if (users.some((user) => user.email === email)) {
      showToast("এই ইমেইল দিয়ে ইতিমধ্যে একটি অ্যাকাউন্ট আছে।");
      return;
    }
    const user = {
      id: crypto.randomUUID(),
      name: String(form.get("name")).trim(),
      email,
      mobile: String(form.get("mobile")).trim(),
      bloodGroup: String(form.get("bloodGroup")),
      division: String(form.get("division")),
      district: String(form.get("district")).trim(),
      upazila: String(form.get("upazila")).trim(),
      area: String(form.get("area")).trim(),
      available: form.get("available") === "on",
      isNumberPrivate: true,
      lastDonation: "",
      joinedAt: new Date().toISOString(),
    };
    setUsers((existing) => [...existing, user]);
    setCurrentUser({ ...user, remember: true });
    closeModal();
    navigate("dashboard");
    showToast("স্বাগতম! আপনার অ্যাকাউন্ট তৈরি হয়েছে।");
  }

  function submitLogin(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email")).trim().toLowerCase();
    const user = users.find((item) => item.email === email);
    if (!user) {
      showToast("এই ইমেইলে কোনো অ্যাকাউন্ট নেই। আগে নিবন্ধন করুন।");
      return;
    }
    setCurrentUser({ ...user, remember: form.get("remember") === "on" });
    if (modal === "request") {
      setModal("request");
    } else if (reportTarget) {
      setModal("report");
    } else {
      closeModal();
    }
    navigate("dashboard");
    showToast(`স্বাগতম, ${user.name}!`);
  }

  function submitRequest(event) {
    event.preventDefault();
    if (!currentUser) {
      setModal("login");
      showToast("রক্তের আবেদন করতে প্রথমে লগইন করুন।");
      return;
    }
    const form = new FormData(event.currentTarget);
    const requiredAt = String(form.get("requiredAt"));
    if (new Date(requiredAt).getTime() < Date.now()) {
      showToast("অনুগ্রহ করে বর্তমান সময়ের পরের তারিখ ও সময় দিন।");
      return;
    }
    const request = {
      id: crypto.randomUUID(),
      ownerId: currentUser.id,
      patientName: String(form.get("patientName")).trim(),
      bloodGroup: String(form.get("bloodGroup")),
      units: Number(form.get("units")),
      hospital: String(form.get("hospital")).trim(),
      requiredAt,
      contact: String(form.get("contact")).trim(),
      division: String(form.get("division")),
      district: String(form.get("district")).trim(),
      upazila: String(form.get("upazila")).trim(),
      urgent: new Date(requiredAt).getTime() - Date.now() < 24 * 60 * 60 * 1000,
      status: "active",
      createdAt: new Date().toISOString(),
    };
    setRequests((existing) => [request, ...existing]);
    setModal("");
    event.currentTarget.reset();
    showToast("রক্তের আবেদনটি সফলভাবে জমা হয়েছে।");
    navigate("requests");
  }

  function updateRequestStatus(id, status) {
    setRequests((existing) =>
      existing.map((request) =>
        request.id === id && request.ownerId === currentUser?.id
          ? { ...request, status }
          : request,
      ),
    );
    showToast(
      status === "found"
        ? "আবেদনটি রক্ত পাওয়া গেছে হিসেবে চিহ্নিত হয়েছে।"
        : "আবেদনটি বাতিল করা হয়েছে।",
    );
  }

  function handleContact(donor) {
    if (donor.isNumberPrivate !== false) {
      showToast(
        "দাতা ফোন নম্বর ব্যক্তিগত রেখেছেন। অনুগ্রহ করে সরাসরি যোগাযোগের অনুমতি চান।",
      );
    } else {
      showToast(
        donor.mobile
          ? `যোগাযোগ নম্বর: ${donor.mobile}`
          : "এই দাতার যোগাযোগ নম্বর দেওয়া নেই।",
      );
    }
  }

  const pageProps = {
    page,
    navigate,
    setModal,
    closeModal,
    setFilters,
    filters,
    stats,
    donors,
    activeRequests,
    currentUser,
    setCurrentUser,
    guestUpazila,
    setGuestUpazila,
    areaUpazila,
    myAreaRequests,
    setRequestFilters,
    faqOpen,
    setFaqOpen,
    handleContact,
    openReport,
    becomeDonor,
    reportTarget,
    submitReport,
    filteredDonors,
    requestFilters,
    filteredRequests,
    myRequests,
    profileEdit,
    setProfileEdit,
    updateUser,
    showToast,
    updateRequestStatus,
  };

  const navItems = [
    ["home", "হোম"],
    ["donors", "রক্তদাতা খুঁজুন"],
    ["requests", "রক্তের আবেদন"],
    ["about", "আমাদের সম্পর্কে"],
  ];

    return {
    page, setPage, menuOpen, setMenuOpen, modal, setModal, closeModal, toast, storageWarning,
    showToast, navigate, submitRegistration, submitLogin, submitRequest,
    pageProps, navItems, requests,
  };
}
