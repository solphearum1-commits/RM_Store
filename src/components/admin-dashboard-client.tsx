"use client";

import React, { useEffect, useState, useCallback, useRef } from "react";
import JSZip from "jszip";
import {
  DollarSign,
  ShoppingCart,
  Clock,
  Package,
  CheckCircle2,
  XCircle,
  Eye,
  Plus,
  Pencil,
  Trash2,
  Wrench,
  X,
  RefreshCw,
  FolderUp,
  FileArchive,
  Mail,
  Copy,
  Check,
  ImagePlus,
  KeyRound,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FieldInput, FieldTextarea } from "@/components/ui/field";
import {
  CATEGORY_LABELS,
  PAYMENT_STATUS_LABELS,
  REQUEST_STATUS_LABELS,
  formatUsd,
  formatKhr,
} from "@/lib/utils";

interface AdminStats {
  totalRevenueUsd: number;
  totalRevenueKhr: number;
  totalOrders: number;
  pendingApprovals: number;
  totalProducts: number;
  newRequests: number;
}

interface AdminProduct {
  id: string;
  title: string;
  slug: string;
  description: string;
  priceUsd: number;
  category: string;
  imageUrl: string;
  demoUrl: string | null;
  deliveryContent: string;
  deliveryFilePath: string | null;
  deliveryFileName: string | null;
  stock: number;
  buildStatus: string;
  isActive: boolean;
}

interface AdminOrder {
  id: string;
  orderCode: string;
  customerName: string;
  customerTelegram: string;
  customerGmail: string | null;
  totalUsd: number;
  totalKhr: number;
  paymentStatus: string;
  receiptImageUrl: string;
  createdAt: string;
  items: {
    id: string;
    quantity: number;
    priceUsd: number;
    product: { id: string; title: string };
  }[];
}

interface AdminCustomRequest {
  id: string;
  customerName: string;
  telegramContact: string;
  serviceType: string;
  budget: string;
  details: string;
  status: string;
  createdAt: string;
}

const EMPTY_FORM = {
  title: "",
  description: "",
  priceUsd: "15",
  category: "SOURCE_CODE",
  imageUrl: "/images/pos-system.svg",
  demoUrl: "",
  deliveryContent: "",
  deliveryFilePath: "",
  deliveryFileName: "",
  stock: "20",
  buildStatus: "CREATED",
  isActive: true,
};

export function AdminDashboardClient() {
  const [tab, setTab] = useState<"orders" | "products" | "requests">("orders");
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [products, setProducts] = useState<AdminProduct[]>([]);
  const [requests, setRequests] = useState<AdminCustomRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [receiptModalUrl, setReceiptModalUrl] = useState<string | null>(null);

  // Product modal state
  const [productModalOpen, setProductModalOpen] = useState(false);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [savingProduct, setSavingProduct] = useState(false);
  const [zipStatus, setZipStatus] = useState<string | null>(null);
  const [zipUploading, setZipUploading] = useState(false);
  const [zipError, setZipError] = useState<string | null>(null);
  const [imageUploading, setImageUploading] = useState(false);
  const folderInputRef = useRef<HTMLInputElement | null>(null);
  const zipInputRef = useRef<HTMLInputElement | null>(null);
  const imageInputRef = useRef<HTMLInputElement | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [copiedGmailId, setCopiedGmailId] = useState<string | null>(null);
  const [pwModalOpen, setPwModalOpen] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [pwSaving, setPwSaving] = useState(false);
  const [pwError, setPwError] = useState<string | null>(null);

  // Account Vault modal state
  const [vaultProduct, setVaultProduct] = useState<AdminProduct | null>(null);
  const [vaultItems, setVaultItems] = useState<
    { id: string; credentials: string; isUsed: boolean; orderCode: string | null }[]
  >([]);
  const [vaultText, setVaultText] = useState("");
  const [vaultLoading, setVaultLoading] = useState(false);
  const [vaultSaving, setVaultSaving] = useState(false);

  async function openAccountVault(p: AdminProduct) {
    setVaultProduct(p);
    setVaultText("");
    setVaultLoading(true);
    try {
      const res = await fetch(`/api/admin/products/${p.id}/accounts`);
      const data = await res.json();
      setVaultItems(data.items || []);
    } catch {
      setVaultItems([]);
    } finally {
      setVaultLoading(false);
    }
  }

  async function handleAddVaultAccounts(e: React.FormEvent) {
    e.preventDefault();
    if (!vaultProduct || !vaultText.trim()) return;
    setVaultSaving(true);
    try {
      const res = await fetch(`/api/admin/products/${vaultProduct.id}/accounts`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ accountsText: vaultText }),
      });
      if (res.ok) {
        setVaultText("");
        await openAccountVault(vaultProduct);
        await loadAll();
      }
    } finally {
      setVaultSaving(false);
    }
  }

  async function handleDeleteVaultAccount(accountId: string) {
    if (!vaultProduct) return;
    await fetch(
      `/api/admin/products/${vaultProduct.id}/accounts?accountId=${encodeURIComponent(
        accountId
      )}`,
      { method: "DELETE" }
    );
    await openAccountVault(vaultProduct);
    await loadAll();
  }

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [statsRes, ordersRes, productsRes, requestsRes] = await Promise.all([
        fetch("/api/admin/stats"),
        fetch("/api/admin/orders"),
        fetch("/api/admin/products"),
        fetch("/api/admin/custom-requests"),
      ]);
      if (statsRes.ok) setStats((await statsRes.json()).stats);
      if (ordersRes.ok) setOrders((await ordersRes.json()).orders);
      if (productsRes.ok) setProducts((await productsRes.json()).products);
      if (requestsRes.ok) setRequests((await requestsRes.json()).requests);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  function notify(msg: string) {
    setFeedback(msg);
    setTimeout(() => setFeedback(null), 3500);
  }

  async function updateOrderStatus(orderId: string, paymentStatus: "APPROVED" | "REJECTED") {
    const res = await fetch(`/api/admin/orders/${orderId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ paymentStatus }),
    });
    if (res.ok) {
      notify(
        paymentStatus === "APPROVED"
          ? "បានអនុម័តការបញ្ជាទិញ និងដោះសោទំនិញជូនអតិថិជន!"
          : "បានបដិសេធការបញ្ជាទិញ!"
      );
      loadAll();
    }
  }

  async function updateRequestStatus(id: string, status: string) {
    const res = await fetch(`/api/admin/custom-requests/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      notify("បានធ្វើបច្ចុប្បន្នភាពស្ថានភាពសំណើ!");
      loadAll();
    }
  }

  function openCreateProduct() {
    setEditingProductId(null);
    setForm(EMPTY_FORM);
    setZipStatus(null);
    setZipError(null);
    setProductModalOpen(true);
  }

  function openEditProduct(p: AdminProduct) {
    setEditingProductId(p.id);
    setForm({
      title: p.title,
      description: p.description,
      priceUsd: String(p.priceUsd),
      category: p.category,
      imageUrl: p.imageUrl,
      demoUrl: p.demoUrl || "",
      deliveryContent: p.deliveryContent,
      deliveryFilePath: p.deliveryFilePath || "",
      deliveryFileName: p.deliveryFileName || "",
      stock: String(p.stock),
      buildStatus: p.buildStatus || "CREATED",
      isActive: p.isActive,
    });
    setZipStatus(null);
    setZipError(null);
    setProductModalOpen(true);
  }

  async function uploadZipFileToServer(file: File, label: string) {
    setZipUploading(true);
    setZipError(null);
    setZipStatus(`កំពុងផ្ទុកឯកសារ ${label} ឡើង...`);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/admin/upload-deliverable", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        setZipError(data.error || "មិនអាចផ្ទុកឯកសារ ZIP បានទេ");
        setZipStatus(null);
        return;
      }
      setForm((prev) => ({
        ...prev,
        deliveryFilePath: data.deliveryFilePath,
        deliveryFileName: data.deliveryFileName,
      }));
      const mb = (data.sizeBytes / (1024 * 1024)).toFixed(2);
      setZipStatus(`✓ បានផ្ទុករួចរាល់: ${data.deliveryFileName} (${mb} MB)`);
    } catch {
      setZipError("មានបញ្ហាការតភ្ជាប់ក្នុងការផ្ទុកឯកសារ ZIP");
      setZipStatus(null);
    } finally {
      setZipUploading(false);
    }
  }

  async function handleFolderSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const fileList = e.target.files;
    if (!fileList || fileList.length === 0) return;

    setZipUploading(true);
    setZipError(null);
    setZipStatus("កំពុងបង្រួម Folder ទៅជាឯកសារ ZIP...");

    try {
      const zip = new JSZip();
      const files = Array.from(fileList);
      let includedCount = 0;
      let rootFolderName = "digital-package";

      const firstRel = (files[0] as File & { webkitRelativePath?: string })
        .webkitRelativePath;
      if (firstRel && firstRel.includes("/")) {
        rootFolderName = firstRel.split("/")[0] || rootFolderName;
      }

      for (const file of files) {
        const relPath =
          (file as File & { webkitRelativePath?: string }).webkitRelativePath ||
          file.name;
        const segments = relPath.split("/");
        // Skip heavy dependency/build/git folders automatically
        if (
          segments.some(
            (s) => s === "node_modules" || s === ".git" || s === ".next"
          )
        ) {
          continue;
        }
        zip.file(relPath, file);
        includedCount += 1;
      }

      if (includedCount === 0) {
        setZipError("Folder នេះមិនមានឯកសារសម្រាប់បង្រួមទេ");
        setZipStatus(null);
        setZipUploading(false);
        return;
      }

      setZipStatus(`កំពុងបង្រួម ${includedCount} ឯកសារ ទៅជា ${rootFolderName}.zip...`);
      const blob = await zip.generateAsync({
        type: "blob",
        compression: "DEFLATE",
        compressionOptions: { level: 6 },
      });

      const zipFile = new File([blob], `${rootFolderName}.zip`, {
        type: "application/zip",
      });
      await uploadZipFileToServer(zipFile, `${rootFolderName}.zip`);
    } catch (err) {
      console.error("Folder zip error:", err);
      setZipError("មានបញ្ហាក្នុងការបង្រួម Folder ជា ZIP");
      setZipStatus(null);
      setZipUploading(false);
    } finally {
      e.target.value = "";
    }
  }

  async function handleDirectZipSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    await uploadZipFileToServer(file, file.name);
    e.target.value = "";
  }

  async function handleProductImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (res.ok && data.url) {
        setForm((prev) => ({ ...prev, imageUrl: data.url }));
        notify("បានផ្ទុករូបភាពផលិតផលដោយជោគជ័យ!");
      } else {
        alert(data.error || "មិនអាចផ្ទុករូបភាពបានទេ");
      }
    } catch {
      alert("មានបញ្ហាក្នុងការផ្ទុករូបភាព");
    } finally {
      setImageUploading(false);
      e.target.value = "";
    }
  }

  async function handleSaveProduct(e: React.FormEvent) {
    e.preventDefault();
    setSavingProduct(true);
    try {
      const payload = {
        title: form.title,
        description: form.description,
        priceUsd: parseFloat(form.priceUsd),
        category: form.category,
        imageUrl: form.imageUrl,
        demoUrl: form.demoUrl || null,
        deliveryContent: form.deliveryContent,
        deliveryFilePath: form.deliveryFilePath || null,
        deliveryFileName: form.deliveryFileName || null,
        stock: parseInt(form.stock, 10) || 0,
        buildStatus: form.buildStatus,
        isActive: form.isActive,
      };

      const url = editingProductId
        ? `/api/admin/products/${editingProductId}`
        : "/api/admin/products";
      const method = editingProductId ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        setProductModalOpen(false);
        notify(
          editingProductId
            ? "បានកែប្រែផលិតផលដោយជោគជ័យ!"
            : "បានបង្កើតផលិតផលថ្មីដោយជោគជ័យ!"
        );
        loadAll();
      }
    } finally {
      setSavingProduct(false);
    }
  }

  async function updateBuildStatus(p: AdminProduct, nextStatus: string) {
    const res = await fetch(`/api/admin/products/${p.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ buildStatus: nextStatus }),
    });
    if (res.ok) {
      const labels: Record<string, string> = {
        CREATED: "បានបង្កើត / បើកលក់",
        IN_PROGRESS: "កំពុងធ្វើ",
        NOT_OPEN: "មិនទាន់បើក",
        NOT_CREATED: "មិនទាន់បានបង្កើត",
      };
      notify(`បានប្តូរស្ថានភាពជា «${labels[nextStatus] || nextStatus}»!`);
      loadAll();
    }
  }

  async function handleChangePassword(e: React.FormEvent) {
    e.preventDefault();
    setPwSaving(true);
    setPwError(null);
    try {
      const res = await fetch("/api/auth/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const data = await res.json();
      if (!res.ok) {
        setPwError(data.error || "មិនអាចប្តូរពាក្យសម្ងាត់បានទេ");
      } else {
        setPwModalOpen(false);
        setCurrentPassword("");
        setNewPassword("");
        notify("បានប្តូរពាក្យសម្ងាត់ Admin ដោយជោគជ័យ!");
      }
    } catch {
      setPwError("មានបញ្ហាការតភ្ជាប់");
    } finally {
      setPwSaving(false);
    }
  }

  async function handleDeleteProduct(id: string) {
    if (!confirm("តើអ្នកពិតជាចង់លុបផលិតផលនេះមែនទេ?")) return;
    const res = await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
    if (res.ok) {
      const data = await res.json();
      notify(data.message || "បានលុបផលិតផល!");
      loadAll();
    }
  }

  return (
    <div className="container py-10 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">
            ផ្ទាំងគ្រប់គ្រង Admin — RM_Store
          </h1>
          <p className="text-sm text-muted-foreground">
            គ្រប់គ្រងការបញ្ជាទិញ KHQR ផលិតផលឌីជីថល និងសំណើកុម្ម៉ង់តាមតម្រូវការ
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setPwError(null);
              setPwModalOpen(true);
            }}
          >
            <KeyRound className="h-4 w-4 text-primary" />
            ប្តូរពាក្យសម្ងាត់
          </Button>
          <Button variant="outline" size="sm" onClick={loadAll} disabled={loading}>
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
            ផ្ទុកឡើងវិញ
          </Button>
        </div>
      </div>

      {feedback && (
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm font-medium text-emerald-700 dark:text-emerald-300">
          ✓ {feedback}
        </div>
      )}

      {/* Overview Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-border bg-card p-5 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>ចំណូលសរុប (បានអនុម័ត)</span>
            <DollarSign className="h-4 w-4 text-emerald-500" />
          </div>
          <p className="text-2xl font-extrabold text-primary">
            {formatUsd(stats?.totalRevenueUsd ?? 0)}
          </p>
          <p className="text-xs text-muted-foreground">
            {formatKhr(stats?.totalRevenueKhr ?? 0, true)}
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>ការបញ្ជាទិញសរុប</span>
            <ShoppingCart className="h-4 w-4 text-blue-500" />
          </div>
          <p className="text-2xl font-extrabold">{stats?.totalOrders ?? 0}</p>
          <p className="text-xs text-muted-foreground">ការបញ្ជាទិញទាំងអស់</p>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>កំពុងរង់ចាំអនុម័ត</span>
            <Clock className="h-4 w-4 text-amber-500" />
          </div>
          <p className="text-2xl font-extrabold text-amber-500">
            {stats?.pendingApprovals ?? 0}
          </p>
          <p className="text-xs text-muted-foreground">ត្រូវការត្រួតពិនិត្យ KHQR</p>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>ផលិតផលសរុប</span>
            <Package className="h-4 w-4 text-purple-500" />
          </div>
          <p className="text-2xl font-extrabold">{stats?.totalProducts ?? 0}</p>
          <p className="text-xs text-muted-foreground">
            សំណើថ្មី: {stats?.newRequests ?? 0}
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-border pb-3">
        <Button
          variant={tab === "orders" ? "primary" : "outline"}
          size="sm"
          onClick={() => setTab("orders")}
        >
          <ShoppingCart className="h-4 w-4" />
          ការបញ្ជាទិញ ({orders.length})
        </Button>
        <Button
          variant={tab === "products" ? "primary" : "outline"}
          size="sm"
          onClick={() => setTab("products")}
        >
          <Package className="h-4 w-4" />
          ផលិតផល ({products.length})
        </Button>
        <Button
          variant={tab === "requests" ? "primary" : "outline"}
          size="sm"
          onClick={() => setTab("requests")}
        >
          <Wrench className="h-4 w-4" />
          សំណើតាមតម្រូវការ ({requests.length})
        </Button>
      </div>

      {/* Orders Tab */}
      {tab === "orders" && (
        <div className="space-y-4">
          {orders.length === 0 ? (
            <div className="rounded-2xl border border-border bg-card p-10 text-center text-sm text-muted-foreground">
              មិនទាន់មានការបញ្ជាទិញនៅឡើយទេ
            </div>
          ) : (
            <div className="overflow-x-auto rounded-2xl border border-border bg-card">
              <table className="w-full text-sm text-left">
                <thead className="bg-muted/60 text-xs text-muted-foreground border-b border-border">
                  <tr>
                    <th className="px-4 py-3">លេខកូដ</th>
                    <th className="px-4 py-3">អតិថិជន / Telegram</th>
                    <th className="px-4 py-3">ផលិតផល</th>
                    <th className="px-4 py-3">សរុប</th>
                    <th className="px-4 py-3">វិក្កយបត្រ</th>
                    <th className="px-4 py-3">ស្ថានភាព</th>
                    <th className="px-4 py-3 text-right">សកម្មភាព</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {orders.map((order) => (
                    <tr key={order.id} className="hover:bg-muted/30">
                      <td className="px-4 py-3 font-bold text-primary whitespace-nowrap">
                        {order.orderCode}
                      </td>
                      <td className="px-4 py-3">
                        <div className="font-medium">{order.customerName}</div>
                        <div className="text-xs text-muted-foreground">
                          {order.customerTelegram}
                        </div>
                        {order.customerGmail && (
                          <button
                            type="button"
                            onClick={() => {
                              navigator.clipboard?.writeText(order.customerGmail || "");
                              setCopiedGmailId(order.id);
                              setTimeout(() => setCopiedGmailId(null), 2000);
                            }}
                            className="mt-1 inline-flex items-center gap-1 rounded-full bg-purple-500/15 border border-purple-500/25 px-2 py-0.5 text-[11px] font-semibold text-purple-700 dark:text-purple-300 hover:bg-purple-500/25"
                            title="ចុចដើម្បីចម្លង Gmail"
                          >
                            <Mail className="h-3 w-3" />
                            {order.customerGmail}
                            {copiedGmailId === order.id ? (
                              <Check className="h-3 w-3 text-emerald-500" />
                            ) : (
                              <Copy className="h-3 w-3 opacity-70" />
                            )}
                          </button>
                        )}
                      </td>
                      <td className="px-4 py-3 max-w-xs">
                        {order.items.map((i) => (
                          <div key={i.id} className="text-xs line-clamp-1">
                            • {i.product.title} (x{i.quantity})
                          </div>
                        ))}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <div className="font-bold">{formatUsd(order.totalUsd)}</div>
                        <div className="text-xs text-muted-foreground">
                          {formatKhr(order.totalKhr, true)}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        {order.receiptImageUrl ? (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setReceiptModalUrl(order.receiptImageUrl)}
                          >
                            <Eye className="h-3.5 w-3.5" />
                            មើលរូប
                          </Button>
                        ) : (
                          <Badge tone="blue">Bakong KHQR</Badge>
                        )}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <Badge
                          tone={
                            order.paymentStatus === "APPROVED"
                              ? "green"
                              : order.paymentStatus === "REJECTED"
                              ? "red"
                              : "amber"
                          }
                        >
                          {PAYMENT_STATUS_LABELS[order.paymentStatus] ||
                            order.paymentStatus}
                        </Badge>
                      </td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">
                        <div className="inline-flex gap-1.5">
                          {order.paymentStatus !== "APPROVED" && (
                            <Button
                              variant="primary"
                              size="sm"
                              onClick={() => updateOrderStatus(order.id, "APPROVED")}
                            >
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              អនុម័ត
                            </Button>
                          )}
                          {order.paymentStatus !== "REJECTED" && (
                            <Button
                              variant="danger"
                              size="sm"
                              onClick={() => updateOrderStatus(order.id, "REJECTED")}
                            >
                              <XCircle className="h-3.5 w-3.5" />
                              បដិសេធ
                            </Button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Products Tab */}
      {tab === "products" && (
        <div className="space-y-4">
          <div className="flex justify-end">
            <Button variant="primary" onClick={openCreateProduct}>
              <Plus className="h-4 w-4" />
              បន្ថែមផលិតផលថ្មី
            </Button>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-border bg-card">
            <table className="w-full text-sm text-left">
              <thead className="bg-muted/60 text-xs text-muted-foreground border-b border-border">
                <tr>
                  <th className="px-4 py-3">ផលិតផល</th>
                  <th className="px-4 py-3">ប្រភេទ</th>
                  <th className="px-4 py-3">តម្លៃ</th>
                  <th className="px-4 py-3">ស្តុក</th>
                  <th className="px-4 py-3">ស្ថានភាព</th>
                  <th className="px-4 py-3 text-right">សកម្មភាព</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {products.map((p) => (
                  <tr key={p.id} className="hover:bg-muted/30">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <img
                          src={p.imageUrl}
                          alt={p.title}
                          className="h-11 w-16 rounded-lg object-cover border border-border shrink-0"
                        />
                        <div className="min-w-0">
                          <div className="font-semibold line-clamp-1 flex items-center gap-1.5">
                            <span>{p.title}</span>
                            {p.deliveryFilePath && (
                              <Badge tone="purple" className="shrink-0">
                                <FileArchive className="h-3 w-3" />
                                ZIP
                              </Badge>
                            )}
                          </div>
                          <div className="text-xs text-muted-foreground line-clamp-1">
                            /{p.slug}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <Badge tone="blue">{CATEGORY_LABELS[p.category] || p.category}</Badge>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      {p.priceUsd <= 0 ? (
                        <Badge tone="green">FREE ($0)</Badge>
                      ) : (
                        <>
                          <div className="font-bold">{formatUsd(p.priceUsd)}</div>
                          <div className="text-xs text-muted-foreground">
                            {formatKhr(p.priceUsd)}
                          </div>
                        </>
                      )}
                    </td>
                    <td className="px-4 py-3">{p.stock}</td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <select
                          value={p.buildStatus || "CREATED"}
                          onChange={(e) => updateBuildStatus(p, e.target.value)}
                          className="rounded-lg border border-input bg-background px-2 py-1 text-xs font-semibold"
                        >
                          <option value="CREATED">បានបង្កើត / បើក</option>
                          <option value="IN_PROGRESS">កំពុងធ្វើ</option>
                          <option value="NOT_OPEN">មិនទាន់បើក</option>
                          <option value="NOT_CREATED">មិនទាន់បានបង្កើត</option>
                        </select>
                        {!p.isActive && <Badge tone="red">បានបិទ</Badge>}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right whitespace-nowrap">
                      <div className="inline-flex gap-1.5">
                        {p.category === "ACCOUNT" && (
                          <Button
                            variant="secondary"
                            size="sm"
                            onClick={() => openAccountVault(p)}
                          >
                            <KeyRound className="h-3.5 w-3.5 text-primary" />
                            ស្តុក Gmail
                          </Button>
                        )}
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => openEditProduct(p)}
                        >
                          <Pencil className="h-3.5 w-3.5" />
                          កែប្រែ
                        </Button>
                        <Button
                          variant="danger"
                          size="sm"
                          onClick={() => handleDeleteProduct(p.id)}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Custom Requests Tab */}
      {tab === "requests" && (
        <div className="space-y-4">
          {requests.length === 0 ? (
            <div className="rounded-2xl border border-border bg-card p-10 text-center text-sm text-muted-foreground">
              មិនទាន់មានសំណើកុម្ម៉ង់តាមតម្រូវការនៅឡើយទេ
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {requests.map((r) => (
                <div
                  key={r.id}
                  className="rounded-2xl border border-border bg-card p-5 space-y-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-bold">{r.customerName}</h3>
                      <p className="text-xs text-primary">{r.telegramContact}</p>
                    </div>
                    <Badge
                      tone={
                        r.status === "COMPLETED"
                          ? "green"
                          : r.status === "IN_PROGRESS"
                          ? "blue"
                          : "amber"
                      }
                    >
                      {REQUEST_STATUS_LABELS[r.status] || r.status}
                    </Badge>
                  </div>
                  <div className="text-xs text-muted-foreground space-y-1">
                    <p>
                      <strong className="text-foreground">សេវាកម្ម៖</strong> {r.serviceType}
                    </p>
                    <p>
                      <strong className="text-foreground">ថវិកា៖</strong> {r.budget}
                    </p>
                  </div>
                  <p className="text-sm rounded-xl bg-muted/50 p-3 whitespace-pre-line">
                    {r.details}
                  </p>
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[11px] text-muted-foreground">
                      {new Date(r.createdAt).toLocaleString("km-KH")}
                    </span>
                    <select
                      value={r.status}
                      onChange={(e) => updateRequestStatus(r.id, e.target.value)}
                      className="rounded-lg border border-input bg-background px-2.5 py-1.5 text-xs font-medium"
                    >
                      <option value="NEW">ថ្មី (NEW)</option>
                      <option value="IN_PROGRESS">កំពុងដំណើរការ (IN_PROGRESS)</option>
                      <option value="COMPLETED">បានបញ្ចប់ (COMPLETED)</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Change Password Modal */}
      {pwModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          onClick={() => setPwModalOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-card border border-border p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h3 className="text-base font-bold flex items-center gap-2">
                <KeyRound className="h-4 w-4 text-primary" />
                ប្តូរពាក្យសម្ងាត់ Admin
              </h3>
              <Button variant="ghost" size="icon" onClick={() => setPwModalOpen(false)}>
                <X className="h-5 w-5" />
              </Button>
            </div>
            {pwError && (
              <div className="rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-xs text-destructive">
                {pwError}
              </div>
            )}
            <form onSubmit={handleChangePassword} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold">ពាក្យសម្ងាត់បច្ចុប្បន្ន *</label>
                <FieldInput
                  type="password"
                  required
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="••••••••"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">ពាក្យសម្ងាត់ថ្មី (យ៉ាងតិច ៨ តួអក្សរ) *</label>
                <FieldInput
                  type="password"
                  required
                  minLength={8}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="••••••••"
                />
              </div>
              <div className="flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => setPwModalOpen(false)}>
                  បោះបង់
                </Button>
                <Button type="submit" variant="primary" disabled={pwSaving}>
                  {pwSaving ? "កំពុងរក្សាទុក..." : "រក្សាទុកពាក្យសម្ងាត់ថ្មី"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Receipt Preview Modal */}
      {receiptModalUrl && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          onClick={() => setReceiptModalUrl(null)}
        >
          <div
            className="relative max-w-lg w-full rounded-2xl bg-card border border-border p-5 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-bold">រូបភាពវិក្កយបត្របង់ប្រាក់ (KHQR Receipt)</h3>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setReceiptModalUrl(null)}
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
            <img
              src={receiptModalUrl}
              alt="Payment receipt"
              className="max-h-[70vh] w-full object-contain rounded-xl border border-border bg-background"
            />
          </div>
        </div>
      )}

      {/* Product Create/Edit Modal */}
      {productModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 overflow-y-auto">
          <div className="w-full max-w-2xl rounded-2xl bg-card border border-border p-6 space-y-4 my-8">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h3 className="text-lg font-bold">
                {editingProductId ? "កែប្រែផលិតផល" : "បង្កើតផលិតផលថ្មី"}
              </h3>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setProductModalOpen(false)}
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1">
                  <label className="text-xs font-semibold">ឈ្មោះផលិតផល *</label>
                  <FieldInput
                    required
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold">ប្រភេទ *</label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
                  >
                    <option value="SOURCE_CODE">Source Code</option>
                    <option value="ACCOUNT">អាខោន Gemini Pro</option>
                    <option value="COURSE">វគ្គបង្រៀន</option>
                    <option value="SERVICE">សេវាកម្មផ្សេងៗ</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <label className="text-xs font-semibold">តម្លៃ (USD) *</label>
                    <div className="inline-flex rounded-lg border border-border p-0.5 text-[11px]">
                      <button
                        type="button"
                        onClick={() =>
                          setForm({
                            ...form,
                            priceUsd:
                              parseFloat(form.priceUsd) > 0 ? form.priceUsd : "15",
                          })
                        }
                        className={`px-2 py-0.5 rounded-md font-semibold transition ${
                          parseFloat(form.priceUsd || "0") > 0
                            ? "bg-primary text-primary-foreground"
                            : "text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        លក់
                      </button>
                      <button
                        type="button"
                        onClick={() => setForm({ ...form, priceUsd: "0" })}
                        className={`px-2 py-0.5 rounded-md font-semibold transition ${
                          parseFloat(form.priceUsd || "0") === 0
                            ? "bg-emerald-600 text-white"
                            : "text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        Free ($0)
                      </button>
                    </div>
                  </div>
                  <FieldInput
                    type="number"
                    step="0.01"
                    min="0"
                    required
                    value={form.priceUsd}
                    onChange={(e) => setForm({ ...form, priceUsd: e.target.value })}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold">ស្តុក *</label>
                  <FieldInput
                    type="number"
                    min="0"
                    required
                    value={form.stock}
                    onChange={(e) => setForm({ ...form, stock: e.target.value })}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold">ស្ថានភាពបង្កើត *</label>
                  <select
                    value={form.buildStatus}
                    onChange={(e) =>
                      setForm({ ...form, buildStatus: e.target.value })
                    }
                    className="flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
                  >
                    <option value="CREATED">បានបង្កើត / បើកលក់</option>
                    <option value="IN_PROGRESS">កំពុងធ្វើ</option>
                    <option value="NOT_OPEN">មិនទាន់បើក</option>
                    <option value="NOT_CREATED">មិនទាន់បានបង្កើត</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold">ការបង្ហាញលើហាង</label>
                  <select
                    value={form.isActive ? "true" : "false"}
                    onChange={(e) =>
                      setForm({ ...form, isActive: e.target.value === "true" })
                    }
                    className="flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
                  >
                    <option value="true">បង្ហាញលក់ (Active)</option>
                    <option value="false">លាក់ទុក (Inactive)</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold">
                    រូបភាពផលិតផល (Upload ឬ URL) *
                  </label>
                  <input
                    ref={imageInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleProductImageUpload}
                    className="hidden"
                  />
                  <div className="flex gap-2">
                    <FieldInput
                      required
                      value={form.imageUrl}
                      onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
                      placeholder="/uploads/... ឬ https://..."
                    />
                    <Button
                      type="button"
                      variant="outline"
                      size="md"
                      disabled={imageUploading}
                      onClick={() => imageInputRef.current?.click()}
                      className="shrink-0"
                    >
                      <ImagePlus className="h-4 w-4 text-primary" />
                      {imageUploading ? "កំពុងផ្ទុក..." : "Upload"}
                    </Button>
                  </div>
                  {form.imageUrl && (
                    <img
                      src={form.imageUrl}
                      alt="Product preview"
                      className="mt-1.5 h-24 w-40 rounded-lg object-cover border border-border bg-muted"
                    />
                  )}
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold">តំណ Live Demo (ស្រេចចិត្ត)</label>
                  <FieldInput
                    value={form.demoUrl}
                    onChange={(e) => setForm({ ...form, demoUrl: e.target.value })}
                    placeholder="https://..."
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold">ការពិពណ៌នាផលិតផល *</label>
                <FieldTextarea
                  required
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                />
              </div>

              <div className="space-y-2 rounded-xl border border-primary/25 bg-primary/5 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <label className="text-xs font-bold text-primary flex items-center gap-1.5">
                      <FileArchive className="h-4 w-4" />
                      ផ្ទុក Folder ឬឯកសារ ZIP សម្រាប់អតិថិជនទាញយកក្រោយបង់ប្រាក់
                    </label>
                    <p className="text-[11px] text-muted-foreground mt-0.5">
                      រើស Folder ទាំងមូល (ប្រព័ន្ធនឹងបង្រួមជា .zip ស្វ័យប្រវត្តិ និងរំលង node_modules/.git) ឬផ្ទុក .zip ផ្ទាល់។
                    </p>
                  </div>
                </div>

                {/* Hidden folder & zip file inputs */}
                <input
                  ref={folderInputRef}
                  type="file"
                  multiple
                  webkitdirectory=""
                  onChange={handleFolderSelect}
                  className="hidden"
                />
                <input
                  ref={zipInputRef}
                  type="file"
                  accept=".zip,application/zip"
                  onChange={handleDirectZipSelect}
                  className="hidden"
                />

                <div className="flex flex-wrap gap-2 pt-1">
                  <Button
                    type="button"
                    variant="primary"
                    size="sm"
                    disabled={zipUploading}
                    onClick={() => folderInputRef.current?.click()}
                  >
                    <FolderUp className="h-4 w-4" />
                    {zipUploading ? "កំពុងដំណើរការ..." : "ជ្រើសរើស Folder (បង្រួមជា ZIP)"}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={zipUploading}
                    onClick={() => zipInputRef.current?.click()}
                  >
                    <FileArchive className="h-4 w-4" />
                    ផ្ទុកឯកសារ .ZIP ផ្ទាល់
                  </Button>
                </div>

                {zipStatus && (
                  <p className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                    {zipStatus}
                  </p>
                )}
                {zipError && (
                  <p className="text-xs font-medium text-destructive">
                    {zipError}
                  </p>
                )}

                {form.deliveryFilePath && (
                  <div className="flex items-center justify-between gap-2 rounded-lg border border-border bg-card px-3 py-2 text-xs">
                    <span className="flex items-center gap-1.5 font-semibold truncate">
                      <FileArchive className="h-4 w-4 text-primary shrink-0" />
                      <span className="truncate">
                        {form.deliveryFileName || form.deliveryFilePath}
                      </span>
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setForm((prev) => ({
                          ...prev,
                          deliveryFilePath: "",
                          deliveryFileName: "",
                        }));
                        setZipStatus(null);
                      }}
                      className="text-destructive hover:underline shrink-0 font-medium"
                    >
                      ដកចេញ
                    </button>
                  </div>
                )}
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-primary">
                  ខ្លឹមសារសម្ងាត់ / កំណត់ចំណាំបន្ថែម (Delivery Content — ដោះសោក្រោយអនុម័ត)
                </label>
                <FieldTextarea
                  required={!form.deliveryFilePath}
                  placeholder="បញ្ចូលតំណ Download បន្ថែម, លេខកូដអាខោន, ឬការណែនាំដំឡើង..."
                  value={form.deliveryContent}
                  onChange={(e) =>
                    setForm({ ...form, deliveryContent: e.target.value })
                  }
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setProductModalOpen(false)}
                >
                  បោះបង់
                </Button>
                <Button
                  type="submit"
                  variant="primary"
                  disabled={savingProduct || zipUploading}
                >
                  {savingProduct ? "កំពុងរក្សាទុក..." : "រក្សាទុកផលិតផល"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Account Vault Modal (Pre-loaded Gmail Accounts) */}
      {vaultProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 overflow-y-auto"
          onClick={() => setVaultProduct(null)}
        >
          <div
            className="w-full max-w-xl rounded-2xl border border-border bg-card p-6 space-y-4 my-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-bold text-lg flex items-center gap-2">
                  <KeyRound className="h-5 w-5 text-primary" />
                  ស្តុកអាខោន Gmail (Auto-Delivery)
                </h3>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {vaultProduct.title} — ពេលអតិថិជនបង់ប្រាក់រួច ប្រព័ន្ធនឹងផ្ញើអាខោន ១ ជូនភ្លាមៗដោយស្វ័យប្រវត្តិ!
                </p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setVaultProduct(null)}
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            <form onSubmit={handleAddVaultAccounts} className="space-y-2.5">
              <label className="text-xs font-semibold block">
                បន្ថែមអាខោន Gmail ថ្មី (១ ជួរ = ១ អាខោន)
              </label>
              <FieldTextarea
                rows={4}
                placeholder="email1@gmail.com | Password123&#10;email2@gmail.com | Password456"
                value={vaultText}
                onChange={(e) => setVaultText(e.target.value)}
              />
              <div className="flex justify-end">
                <Button
                  type="submit"
                  variant="primary"
                  size="sm"
                  disabled={vaultSaving || !vaultText.trim()}
                >
                  <Plus className="h-4 w-4" />
                  {vaultSaving ? "កំពុងរក្សាទុក..." : "បន្ថែមចូលស្តុក"}
                </Button>
              </div>
            </form>

            <div className="border-t border-border pt-3 space-y-2 max-h-64 overflow-y-auto">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span>
                  នៅសល់៖{" "}
                  <strong className="text-emerald-600">
                    {vaultItems.filter((i) => !i.isUsed).length}
                  </strong>{" "}
                  • លក់រួច៖{" "}
                  <strong className="text-muted-foreground">
                    {vaultItems.filter((i) => i.isUsed).length}
                  </strong>
                </span>
              </div>

              {vaultLoading ? (
                <p className="text-xs text-muted-foreground py-4 text-center">
                  កំពុងទាញយកស្តុក...
                </p>
              ) : vaultItems.length === 0 ? (
                <p className="text-xs text-muted-foreground py-4 text-center">
                  មិនទាន់មានអាខោនក្នុងស្តុកទេ — បើទទេ ប្រព័ន្ធនឹងសួររក Gmail របស់អតិថិជនជំនួសវិញ។
                </p>
              ) : (
                vaultItems.map((acc) => (
                  <div
                    key={acc.id}
                    className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-xs ${
                      acc.isUsed
                        ? "border-border/50 bg-muted/40 text-muted-foreground"
                        : "border-emerald-500/30 bg-emerald-500/5"
                    }`}
                  >
                    <span className="font-mono break-all">{acc.credentials}</span>
                    <div className="flex items-center gap-2 shrink-0">
                      {acc.isUsed ? (
                        <Badge tone="amber">លក់រួច ({acc.orderCode})</Badge>
                      ) : (
                        <>
                          <Badge tone="green">នៅសល់</Badge>
                          <button
                            type="button"
                            onClick={() => handleDeleteVaultAccount(acc.id)}
                            className="text-destructive hover:opacity-80"
                            title="លុប"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
