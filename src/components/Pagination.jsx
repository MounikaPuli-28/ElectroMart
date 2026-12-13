/*
  REACT CONCEPTS: props + lifting state up again. "page" lives in the dashboard;
  this component only shows the buttons and calls onChange(newPage).
*/
import { ChevronLeft, ChevronRight } from 'lucide-react'

export default function Pagination({ page, pages, onChange }) {
  return (
    <div className="flex items-center justify-center gap-4 mt-6 text-sm">
      <button disabled={page <= 1} onClick={() => onChange(page - 1)} className="disabled:text-gray-300 text-blue-600"><ChevronLeft size={18} /></button>
      <span>Page <b>{page}</b> of {pages}</span>
      <button disabled={page >= pages} onClick={() => onChange(page + 1)} className="disabled:text-gray-300 text-blue-600"><ChevronRight size={18} /></button>
    </div>
  )
}
