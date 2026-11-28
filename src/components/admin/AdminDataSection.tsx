import React, { useEffect, useState } from 'react';
import { Download, FileJson, HardDrive, RotateCcw, Upload } from 'lucide-react';
import { useContent } from '../../context/ContentContext';
import type { CmsBackupEnvelope } from '../../types/cms';
import { validateBackupJson } from '../../services/cmsStorage';
import { formatBytes, getMediaStorageSummary } from '../../services/mediaDb';
import { ConfirmDialog } from './ConfirmDialog';

export function AdminDataSection() {
  const { cms, exportBackup, importBackup, resetToDemoDefaults, notify } = useContent();
  const [mediaSummary, setMediaSummary] = useState({ itemCount: 0, totalBytes: 0 });
  const [exporting, setExporting] = useState<'config' | 'full' | null>(null);
  const [pendingImport, setPendingImport] = useState<CmsBackupEnvelope | null>(null);
  const [importError, setImportError] = useState<string | null>(null);
  const [importing, setImporting] = useState(false);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const [resetting, setResetting] = useState(false);

  const refreshSummary = () => {
    void getMediaStorageSummary().then(setMediaSummary);
  };

  useEffect(() => {
    refreshSummary();
  }, [cms.lastUpdated]);

  const triggerDownload = (envelope: CmsBackupEnvelope, filename: string) => {
    const json = JSON.stringify(envelope, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const handleExport = async (includeImages: boolean) => {
    setExporting(includeImages ? 'full' : 'config');
    try {
      const envelope = await exportBackup(includeImages);
      const dateStamp = new Date().toISOString().slice(0, 10);
      const suffix = includeImages ? 'full-backup' : 'config-only';
      triggerDownload(envelope, `carrot-bakes-boba-${suffix}-${dateStamp}.json`);
      if (includeImages && envelope.skippedLargeMediaCount && envelope.skippedLargeMediaCount > 0) {
        notify(
          `Backup exported with uploaded images (${envelope.skippedLargeMediaCount} local video file(s) skipped due to size).`,
          'info'
        );
      } else {
        notify(
          includeImages
            ? 'Full backup (settings + uploaded images) downloaded.'
            : 'Configuration JSON downloaded.'
        );
      }
    } catch {
      notify('Failed to export backup file.', 'error');
    } finally {
      setExporting(null);
    }
  };

  const handleSelectImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setImportError(null);
    try {
      const text = await file.text();
      const result = validateBackupJson(text);
      if (!result.valid || !result.envelope) {
        setImportError(result.error || 'Invalid backup file.');
        return;
      }
      setPendingImport(result.envelope);
    } catch {
      setImportError('Unable to read the selected file.');
    }
  };

  const handleConfirmImport = async () => {
    if (!pendingImport) return;
    setImporting(true);
    try {
      await importBackup(pendingImport);
      setPendingImport(null);
      refreshSummary();
    } catch {
      notify('Failed to import backup.', 'error');
    } finally {
      setImporting(false);
    }
  };

  const handleConfirmReset = async () => {
    setResetting(true);
    try {
      await resetToDemoDefaults();
      setConfirmResetOpen(false);
      refreshSummary();
    } finally {
      setResetting(false);
    }
  };

  return (
    <div className="space-y-8 max-w-4xl">
      <div className="space-y-1">
        <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
          Export, Import &amp; Reset Data
        </h1>
        <p className="text-sm text-[var(--text-secondary)]">
          Download backups of your demonstration edits, restore from a previous JSON export, or reset the site to its original defaults.
        </p>
      </div>

      {/* Browser Storage Summary */}
      <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 flex items-start gap-3.5">
        <HardDrive className="w-5 h-5 text-[var(--accent)] shrink-0 mt-0.5" aria-hidden="true" />
        <div className="space-y-1 text-sm">
          <p className="font-semibold text-[var(--text-primary)]">Current Browser Demo Storage</p>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
            <span className="tabular-nums font-medium text-[var(--text-primary)]">
              {cms.galleries.length}
            </span>{' '}
            galleries,{' '}
            <span className="tabular-nums font-medium text-[var(--text-primary)]">
              {cms.socialMediaItems.length}
            </span>{' '}
            social/video entries, and{' '}
            <span className="tabular-nums font-medium text-[var(--text-primary)]">
              {mediaSummary.itemCount}
            </span>{' '}
            uploaded media {mediaSummary.itemCount === 1 ? 'file' : 'files'} (
            <span className="tabular-nums">{formatBytes(mediaSummary.totalBytes)}</span>) stored locally in this browser.
          </p>
        </div>
      </section>

      {/* Export Options */}
      <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-4">
        <h2 className="font-display text-lg font-semibold text-[var(--text-primary)]">
          Export Website Backup
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 flex flex-col justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
                <FileJson className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
                <span>Export Configuration JSON</span>
              </div>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                Lightweight JSON file containing website text, settings, contact info, opening hours, navigation, menu edits, social links, and gallery metadata. Does not embed binary uploaded files.
              </p>
            </div>
            <button
              type="button"
              disabled={exporting !== null}
              onClick={() => void handleExport(false)}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] cursor-pointer min-h-[40px] disabled:opacity-50"
            >
              <Download className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
              <span>{exporting === 'config' ? 'Exporting...' : 'Download Config JSON'}</span>
            </button>
          </div>

          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 flex flex-col justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
                <Download className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
                <span>Export Full Backup (With Uploaded Images)</span>
              </div>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                Self-contained JSON bundle including all configuration plus uploaded logo, hero, menu, and gallery images from IndexedDB. Large local videos are excluded to keep file size portable.
              </p>
            </div>
            <button
              type="button"
              disabled={exporting !== null}
              onClick={() => void handleExport(true)}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--accent)] text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)] px-4 py-2.5 text-xs sm:text-sm font-semibold cursor-pointer min-h-[40px] disabled:opacity-50"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>{exporting === 'full' ? 'Packaging...' : 'Download Full Backup'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Import Backup */}
      <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-4">
        <div className="space-y-1">
          <h2 className="font-display text-lg font-semibold text-[var(--text-primary)]">
            Import Backup JSON
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
            Restore a previously exported Carrot Bakes &amp; Boba CMS backup file. The file is validated before any existing content is replaced.
          </p>
        </div>

        {importError && (
          <div
            role="alert"
            className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs sm:text-sm text-red-700 dark:text-red-300"
          >
            {importError}
          </div>
        )}

        <label className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors cursor-pointer min-h-[42px]">
          <Upload className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
          <span>Select Backup JSON File</span>
          <input
            type="file"
            accept="application/json,.json"
            onChange={handleSelectImportFile}
            className="sr-only"
          />
        </label>
      </section>

      {/* Reset to Demo Defaults */}
      <section className="rounded-xl border border-red-500/25 bg-[var(--bg-surface)] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="font-display text-lg font-semibold text-[var(--text-primary)]">
            Reset to Original Demo Data
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed max-w-xl">
            Clears all local browser edits and deletes all uploaded images/videos from IndexedDB, restoring the default Carrot Bakes &amp; Boba website content.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setConfirmResetOpen(true)}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-2.5 text-sm font-semibold text-red-700 dark:text-red-300 hover:bg-red-500/20 transition-colors cursor-pointer min-h-[42px] shrink-0"
        >
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          <span>Reset Demo Data</span>
        </button>
      </section>

      {/* Import Confirmation */}
      <ConfirmDialog
        open={Boolean(pendingImport)}
        title="Import backup and replace current edits?"
        description={
          pendingImport
            ? `This backup was exported on ${new Date(pendingImport.exportedAt).toLocaleString()} and includes ${pendingImport.state.galleries.length} galleries, ${pendingImport.state.socialMediaItems.length} social/video entries${pendingImport.media && pendingImport.media.length > 0 ? `, and ${pendingImport.media.length} embedded images` : ''}. Your current unsaved local edits will be replaced.`
            : ''
        }
        confirmLabel="Import & Apply Backup"
        busy={importing}
        onCancel={() => setPendingImport(null)}
        onConfirm={() => void handleConfirmImport()}
      />

      {/* Reset Confirmation */}
      <ConfirmDialog
        open={confirmResetOpen}
        title="Reset all website content to demo defaults?"
        description="This will permanently clear all localStorage CMS changes and delete all uploaded images and videos stored in this browser's IndexedDB. This cannot be undone unless you exported a backup first."
        confirmLabel="Reset Everything"
        destructive
        busy={resetting}
        onCancel={() => setConfirmResetOpen(false)}
        onConfirm={() => void handleConfirmReset()}
      />
    </div>
  );
}
