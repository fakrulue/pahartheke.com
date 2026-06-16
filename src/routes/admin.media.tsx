import { createFileRoute } from "@tanstack/react-router";
import { useState, useCallback } from "react";
import { Upload, Image as ImageIcon, Film, FileText, Trash2, Copy, Check, Search, Grid3x2 as Grid3X3, List, FolderOpen, Plus, X, Eye, Download, MoveVertical as MoreVertical } from "lucide-react";

export const Route = createFileRoute("/admin/media")({
  component: MediaManager,
});

type MediaType = "image" | "video" | "document";
type MediaFile = {
  id: string;
  name: string;
  type: MediaType;
  url: string;
  thumbnail?: string;
  size: string;
  dimensions?: string;
  uploadedAt: string;
  folder: string;
};

const sampleImages = [
  "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?w=400",
  "https://images.pexels.com/photos/1300972/pexels-photo-1300972.jpeg?w=400",
  "https://images.pexels.com/photos/15659802/pexels-photo-15659802.jpeg?w=400",
  "https://images.pexels.com/photos/17377536/pexels-photo-17377536.jpeg?w=400",
  "https://images.pexels.com/photos/1482801/pexels-photo-1482801.jpeg?w=400",
  "https://images.pexels.com/photos/2252584/pexels-photo-2252584.jpeg?w=400",
];

const initialMedia: MediaFile[] = sampleImages.map((url, i) => ({
  id: `media-${i + 1}`,
  name: `product-${i + 1}.jpg`,
  type: "image" as MediaType,
  url,
  thumbnail: url,
  size: `${Math.floor(Math.random() * 500 + 100)} KB`,
  dimensions: `${Math.floor(Math.random() * 1000 + 500)}×${Math.floor(Math.random() * 1000 + 500)}`,
  uploadedAt: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
  folder: "products",
}));

const folders = [
  { id: "all", name: "All Files", icon: FolderOpen },
  { id: "products", name: "Products", icon: ImageIcon },
  { id: "banners", name: "Banners", icon: ImageIcon },
  { id: "icons", name: "Icons", icon: ImageIcon },
];

function MediaManager() {
  const [media, setMedia] = useState<MediaFile[]>(initialMedia);
  const [search, setSearch] = useState("");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [selectedFolder, setSelectedFolder] = useState("all");
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [uploadModal, setUploadModal] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const filtered = media.filter((m) => {
    const matchesSearch = m.name.toLowerCase().includes(search.toLowerCase());
    const matchesFolder = selectedFolder === "all" || m.folder === selectedFolder;
    return matchesSearch && matchesFolder;
  });

  const stats = {
    total: media.length,
    images: media.filter((m) => m.type === "image").length,
    size: `${(media.length * 0.3).toFixed(1)} MB`,
  };

  const handleToggleSelect = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleSelectAll = () => {
    if (selectedIds.size === filtered.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(filtered.map((m) => m.id)));
    }
  };

  const handleDelete = () => {
    if (confirm(`Delete ${selectedIds.size} file(s)?`)) {
      setMedia((prev) => prev.filter((m) => !selectedIds.has(m.id)));
      setSelectedIds(new Set());
    }
  };

  const handleCopyUrl = (url: string, id: string) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    // In real app, would handle file upload
    addMockFile();
  }, []);

  const addMockFile = () => {
    const newFile: MediaFile = {
      id: `media-${Date.now()}`,
      name: `upload-${Date.now()}.jpg`,
      type: "image",
      url: sampleImages[Math.floor(Math.random() * sampleImages.length)],
      thumbnail: sampleImages[Math.floor(Math.random() * sampleImages.length)],
      size: `${Math.floor(Math.random() * 500 + 100)} KB`,
      dimensions: `${Math.floor(Math.random() * 1000 + 500)}×${Math.floor(Math.random() * 1000 + 500)}`,
      uploadedAt: new Date().toISOString(),
      folder: selectedFolder === "all" ? "products" : selectedFolder,
    };
    setMedia((prev) => [newFile, ...prev]);
    setUploadModal(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-semibold text-slate-800">Media Library</h1>
          <p className="mt-1 text-sm text-slate-500">
            {stats.total} files · {stats.images} images · {stats.size} used
          </p>
        </div>
        <button
          onClick={() => setUploadModal(true)}
          className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-600 px-4 py-2.5 text-sm font-semibold text-white shadow hover:shadow-lg"
        >
          <Upload className="h-4 w-4" /> Upload Files
        </button>
      </div>

      <div className="flex gap-6">
        {/* Sidebar */}
        <aside className="hidden w-48 shrink-0 lg:block">
          <div className="rounded-xl border border-slate-200 bg-white p-3">
            <p className="mb-2 px-2 text-xs font-semibold uppercase text-slate-500">Folders</p>
            <ul className="space-y-1">
              {folders.map((folder) => (
                <li key={folder.id}>
                  <button
                    onClick={() => setSelectedFolder(folder.id)}
                    className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm transition ${
                      selectedFolder === folder.id
                        ? "bg-emerald-50 text-emerald-700"
                        : "text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    <folder.icon className="h-4 w-4" />
                    {folder.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Main */}
        <div className="flex-1 space-y-4">
          {/* Toolbar */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 sm:max-w-xs">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                placeholder="Search files..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-10 pr-4 text-sm outline-none focus:border-emerald-500"
              />
            </div>

            <div className="flex items-center gap-2">
              {selectedIds.size > 0 && (
                <>
                  <span className="text-sm text-slate-500">{selectedIds.size} selected</span>
                  <button
                    onClick={handleDelete}
                    className="flex items-center gap-1 rounded-lg bg-red-100 px-3 py-1.5 text-sm font-medium text-red-700 hover:bg-red-200"
                  >
                    <Trash2 className="h-4 w-4" /> Delete
                  </button>
                </>
              )}
            </div>

            <div className="ml-auto flex items-center gap-2">
              <button
                onClick={handleSelectAll}
                className="rounded-lg px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-100"
              >
                {selectedIds.size === filtered.length ? "Deselect all" : "Select all"}
              </button>
              <div className="flex rounded-lg border border-slate-200 bg-white p-1">
                <button
                  onClick={() => setView("grid")}
                  className={`rounded p-1.5 ${view === "grid" ? "bg-slate-100" : ""}`}
                >
                  <Grid3X3 className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setView("list")}
                  className={`rounded p-1.5 ${view === "list" ? "bg-slate-100" : ""}`}
                >
                  <List className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Content */}
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-white py-16">
              <ImageIcon className="h-12 w-12 text-slate-300" />
              <p className="mt-4 text-slate-500">No media files found</p>
              <button
                onClick={() => setUploadModal(true)}
                className="mt-4 flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-600"
              >
                <Plus className="h-4 w-4" /> Upload your first file
              </button>
            </div>
          ) : view === "grid" ? (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {filtered.map((file) => (
                <div
                  key={file.id}
                  onClick={() => handleToggleSelect(file.id)}
                  className={`group relative cursor-pointer overflow-hidden rounded-xl border-2 bg-white transition ${
                    selectedIds.has(file.id)
                      ? "border-emerald-500 ring-2 ring-emerald-200"
                      : "border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <div className="aspect-square">
                    <img
                      src={file.thumbnail || file.url}
                      alt={file.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition group-hover:opacity-100">
                    <div className="absolute bottom-0 left-0 right-0 p-3">
                      <p className="truncate text-xs font-medium text-white">{file.name}</p>
                      <p className="text-[10px] text-white/70">{file.size}</p>
                    </div>
                    <div className="absolute right-2 top-2 flex gap-1">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setPreviewUrl(file.url);
                        }}
                        className="rounded bg-white/90 p-1.5 text-slate-700 hover:bg-white"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCopyUrl(file.url, file.id);
                        }}
                        className="rounded bg-white/90 p-1.5 text-slate-700 hover:bg-white"
                      >
                        {copiedId === file.id ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>
                  {selectedIds.has(file.id) && (
                    <div className="absolute left-2 top-2 grid h-6 w-6 place-items-center rounded-full bg-emerald-500 text-white">
                      <Check className="h-4 w-4" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
              <table className="w-full text-sm">
                <thead className="border-b border-slate-200 bg-slate-50 text-left text-xs font-semibold uppercase text-slate-500">
                  <tr>
                    <th className="w-12 px-4 py-3">
                      <input
                        type="checkbox"
                        checked={selectedIds.size === filtered.length && filtered.length > 0}
                        onChange={handleSelectAll}
                        className="rounded"
                      />
                    </th>
                    <th className="px-4 py-3">File</th>
                    <th className="px-4 py-3">Type</th>
                    <th className="px-4 py-3">Size</th>
                    <th className="px-4 py-3">Uploaded</th>
                    <th className="px-4 py-3"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filtered.map((file) => (
                    <tr
                      key={file.id}
                      onClick={() => handleToggleSelect(file.id)}
                      className={`cursor-pointer hover:bg-slate-50 ${
                        selectedIds.has(file.id) ? "bg-emerald-50" : ""
                      }`}
                    >
                      <td className="px-4 py-3">
                        <input
                          type="checkbox"
                          checked={selectedIds.has(file.id)}
                          onChange={() => handleToggleSelect(file.id)}
                          className="rounded"
                        />
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <img
                            src={file.thumbnail || file.url}
                            alt=""
                            className="h-10 w-10 rounded object-cover"
                          />
                          <span className="font-medium text-slate-800">{file.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className="flex items-center gap-1.5 capitalize text-slate-600">
                          <ImageIcon className="h-4 w-4" /> {file.type}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-slate-600">{file.size}</td>
                      <td className="px-4 py-3 text-slate-600">
                        {new Date(file.uploadedAt).toLocaleDateString()}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex justify-end gap-1">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setPreviewUrl(file.url);
                            }}
                            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                          >
                            <Eye className="h-4 w-4" />
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleCopyUrl(file.url, file.id);
                            }}
                            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                          >
                            {copiedId === file.id ? (
                              <Check className="h-4 w-4 text-emerald-600" />
                            ) : (
                              <Copy className="h-4 w-4" />
                            )}
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              if (confirm("Delete this file?")) {
                                setMedia((prev) => prev.filter((m) => m.id !== file.id));
                              }
                            }}
                            className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Upload Modal */}
      {uploadModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setUploadModal(false)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-xl font-semibold text-slate-800">Upload Files</h2>
              <button onClick={() => setUploadModal(false)} className="rounded-lg p-1 hover:bg-slate-100">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              className={`flex flex-col items-center justify-center rounded-xl border-2 border-dashed p-10 transition ${
                dragActive ? "border-emerald-500 bg-emerald-50" : "border-slate-300"
              }`}
            >
              <Upload className="h-10 w-10 text-slate-400" />
              <p className="mt-4 text-slate-600">Drag and drop files here</p>
              <p className="text-sm text-slate-400">or</p>
              <button
                onClick={addMockFile}
                className="mt-3 rounded-lg bg-emerald-500 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-600"
              >
                Select Files
              </button>
            </div>

            <div className="mt-4 text-center text-xs text-slate-500">
              Supported: JPG, PNG, GIF, WebP, MP4 (Max 10MB)
            </div>
          </div>
        </div>
      )}

      {/* Preview Modal */}
      {previewUrl && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setPreviewUrl(null)}
        >
          <button
            className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
            onClick={() => setPreviewUrl(null)}
          >
            <X className="h-6 w-6" />
          </button>
          <img
            src={previewUrl}
            alt="Preview"
            className="max-h-[90vh] max-w-[90vw] rounded-lg object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}
