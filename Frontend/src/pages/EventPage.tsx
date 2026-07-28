/* eslint-disable @typescript-eslint/no-explicit-any, react-hooks/set-state-in-effect */
import React, { useEffect, useState } from 'react';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { useLanguage } from '../context/LanguageContext';
import { Icon } from '../components/ui/Icon';
import { PageHeaderBar } from '../components/common/PageHeaderBar';
import { Modal } from '../components/ui/Modal';
import { Button } from '../components/ui/Button';
import { useSearchAndFilter } from '../hooks/useSearchAndFilter';
import { useModal } from '../hooks/useModal';
import { dataService } from '../services/dataService';
import type { EventItem } from '../types';
import { Spinner } from '../components/ui/Spinner';
import { ErrorMessage } from '../components/ui/ErrorMessage';

export const EventPage: React.FC = () => {
  const { t } = useLanguage();
  const eventModal = useModal<EventItem>();
  const [events, setEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchEvents = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await dataService.getEvents();
      setEvents(data);
    } catch (err: any) {
      setError(err.message || "Failed to load events");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleCopy = () => alert(t("Copy") + ": Success!");
  const handleExport = (format: string) => alert("Export to " + format.toUpperCase() + ": Success!");

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const filterFn = (item: EventItem, term: string) =>
    item.title.toLowerCase().includes(term.toLowerCase()) ||
    item.details.toLowerCase().includes(term.toLowerCase());

  const {
    searchTerm,
    setSearchTerm,
    sortedData: filteredEvents
  } = useSearchAndFilter<EventItem>({
    initialData: events,
    filterFn,
    initialSortField: 'id',
    initialSortOrder: 'asc'
  });

  useEffect(() => {
    setCurrentPage(1);
  }, [filteredEvents.length, searchTerm]);

  const totalPages = Math.ceil(filteredEvents.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedEvents = filteredEvents.slice(startIndex, startIndex + itemsPerPage);

  return (
    <DashboardLayout>
      <div className="bg-white rounded-[4px] shadow-[0_1px_1px_rgba(0,0,0,.1)] border border-[#e7eaec] overflow-hidden">
        <PageHeaderBar titleKey="Event" iconName="fa-calendar-check-o" />

        <div className="p-[15px]">
          {error && (
            <div className="mb-4">
              <ErrorMessage message={error} onRetry={fetchEvents} />
            </div>
          )}
          {loading && events.length === 0 ? (
            <Spinner size="lg" />
          ) : (
            <div className="border border-[#e7eaec] rounded-[3px] overflow-hidden">
            {/* Toolbar */}
            <div className="bg-[#f8f9fa] border-b border-[#e7eaec] px-[15px] py-[10px] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 select-none">
              <div className="flex gap-2">
                <Button variant="export" onClick={handleCopy}>{t("Copy")}</Button>
                <Button variant="export" onClick={() => handleExport('excel')}>{t("Excel")}</Button>
                <Button variant="export" onClick={() => handleExport('csv')}>{t("CSV")}</Button>
                <Button variant="export" onClick={() => handleExport('pdf')}>{t("PDF")}</Button>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[13px] text-muted">{t("Search")}:</span>
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="border border-[#dfe6e9] rounded px-3 py-1.5 text-[13px] text-dark focus:outline-none focus:ring-1 focus:ring-accent bg-white shadow-sm"
                />
              </div>
            </div>

            {/* Grid Table */}
            <div className="overflow-x-auto w-full">
              <table className="w-full border-collapse">
                <thead className="bg-[#f8f9fa] border-b border-[#e7eaec] select-none">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-muted uppercase tracking-wider w-12">#</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-muted uppercase tracking-wider">{t("Title")}</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-muted uppercase tracking-wider w-36">{t("Date")}</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-muted uppercase tracking-wider">{t("Details")}</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-muted uppercase tracking-wider w-20">{t("Action")}</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-[#f0f0f0]">
                  {filteredEvents.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-4 py-8 text-center text-muted bg-[#fdfdfd] text-[13px]">
                        {t("No data available in table")}
                      </td>
                    </tr>
                  ) : (
                    paginatedEvents.map((item, index) => (
                      <tr key={item.id} className="hover:bg-[#fafafa] transition-colors">
                        <td className="px-4 py-3 text-sm text-dark">{startIndex + index + 1}</td>
                        <td className="px-4 py-3 text-sm text-dark font-medium">{t(item.title)}</td>
                        <td className="px-4 py-3 text-sm text-dark">{item.date}</td>
                        <td className="px-4 py-3 text-sm text-muted max-w-md truncate" title={item.details}>{item.details}</td>
                        <td className="px-4 py-3 text-sm text-dark">
                          <Button
                            variant="success"
                            size="sm"
                            onClick={() => eventModal.open(item)}
                            className="rounded-[3px] px-[8px] py-[5px] text-[13px]"
                          >
                            <Icon name="fa-check-square-o" />
                          </Button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination Footer */}
            <div className="px-4 py-3 border-t border-[#e7eaec] select-none bg-[#fdfdfd]">
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                <div className="text-[13px] text-muted">
                  {t("Showing")} {filteredEvents.length > 0 ? startIndex + 1 : 0} {t("to")}{' '}
                  {Math.min(startIndex + itemsPerPage, filteredEvents.length)} {t("of")} {filteredEvents.length} {t("entries")}
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="secondary"
                    size="sm"
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                  >
                    {t("Previous")}
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    disabled={currentPage >= totalPages || totalPages === 0}
                    onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                  >
                    {t("Next")}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>

      {/* Event Details Modal */}
      <Modal
        isOpen={eventModal.isOpen}
        onClose={eventModal.close}
        title={eventModal.activeItem?.title || "Event Details"}
        maxWidthClass="max-w-lg"
      >
        {eventModal.activeItem && (
          <div className="p-6 space-y-4">
            <div className="flex justify-between items-center text-[12px] text-muted border-b border-[#f0f0f0] pb-2">
              <span>{t("Event Date")}: {eventModal.activeItem.date}</span>
              <span>ID: #{eventModal.activeItem.id}</span>
            </div>
            <p className="text-[14px] text-dark leading-relaxed whitespace-pre-line">
              {eventModal.activeItem.details}
            </p>
            <div className="pt-2 flex justify-end">
              <Button variant="success" onClick={eventModal.close}>
                {t("Close")}
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </DashboardLayout>
  );
};
