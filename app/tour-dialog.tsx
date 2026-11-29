'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

export const TOUR_PRICE = '400.000đ / khách';

const TOUR_INCLUDED = [
  'Hướng dẫn viên địa phương (có tiếng Anh)',
  'Xe điện 3 bánh off-road',
  'Nước uống',
  'Phí vào cửa, phí tham quan (nếu có)',
  'Hỗ trợ chụp ảnh',
];

const TOUR_EXCLUDED = [
  'Di chuyển đến và rời Long Cốc',
  'Đồ ăn, đồ uống ngoài chương trình',
  'Phòng nghỉ',
  'Chi phí cá nhân, tiền tip cho hướng dẫn viên và tài xế',
  'Bảo hiểm du lịch',
];

type TourStep = {
  description: string;
  time: string;
  title: string;
};

type TourDialogProps = {
  brochure?: { alt: string; src: string };
  eyebrow: string;
  highlights?: string[];
  note?: string;
  overview?: string;
  steps: TourStep[];
  time: string;
  title: string;
};

export function TourDialog({ brochure, eyebrow, highlights, note, overview, steps, time, title }: TourDialogProps) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [isOpen]);

  return (
    <>
      <button type="button" className="tour-card" onClick={() => setIsOpen(true)} aria-haspopup="dialog">
        <span className="tour-card-eyebrow">{eyebrow}</span>
        <span className="tour-card-title">{title}</span>
        <span className="tour-card-meta"><b>{time}</b><b>{TOUR_PRICE}</b></span>
        <span className="tour-card-link">Xem lịch trình <b aria-hidden="true">↗</b></span>
      </button>

      {isOpen && createPortal(
        <dialog open className="tour-dialog" aria-label={`Lịch trình ${title}`}>
          <button type="button" className="dialog-backdrop" onClick={() => setIsOpen(false)} aria-label="Đóng lịch trình tour" />
          <article className="tour-dialog-content">
            <button type="button" className="tour-dialog-close" onClick={() => setIsOpen(false)} aria-label="Đóng lịch trình tour">×</button>
            <p className="tour-dialog-eyebrow">{eyebrow} · Tour trải nghiệm 2 giờ</p>
            <h2>{title}</h2>
            <div className="tour-dialog-meta">
              <span>{time}</span>
              <span>{TOUR_PRICE}</span>
              <span>Đón &amp; trả tại Home</span>
            </div>
            {overview && <p className="tour-dialog-overview">{overview}</p>}
            <ol className="tour-timeline">
              {steps.map((step) => (
                <li key={`${step.time}-${step.title}`}>
                  <time>{step.time}</time>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
            {highlights && (
              <>
                <h3 className="tour-dialog-subhead">Điểm nhấn</h3>
                <ul className="tour-highlights">
                  {highlights.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </>
            )}
            <div className="tour-terms">
              <div>
                <h3 className="tour-dialog-subhead">Giá tour đã gồm</h3>
                <ul>{TOUR_INCLUDED.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
              <div>
                <h3 className="tour-dialog-subhead">Chưa gồm</h3>
                <ul>{TOUR_EXCLUDED.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
            </div>
            {note && <p className="tour-dialog-note"><strong>Lưu ý:</strong> {note}</p>}
            <p className="tour-dialog-transport">Di chuyển bằng xe điện 3 bánh off-road thân thiện với môi trường, cùng hướng dẫn viên địa phương.</p>
            {brochure && (
              <a className="tour-brochure" href={brochure.src} target="_blank" rel="noreferrer">
                {/* oxlint-disable-next-line next/no-img-element */}
                <img src={brochure.src} alt={brochure.alt} loading="lazy" />
                <span>Xem tờ giới thiệu tour (tiếng Anh) <b aria-hidden="true">↗</b></span>
              </a>
            )}
            <a className="button button-primary tour-zalo-link" href="https://zalo.me/0388005474" target="_blank" rel="noreferrer">
              Tư vấn tour qua Zalo <span aria-hidden="true">↗</span>
            </a>
          </article>
        </dialog>,
        document.body,
      )}
    </>
  );
}
