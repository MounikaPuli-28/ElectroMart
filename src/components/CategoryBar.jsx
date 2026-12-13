/*
  REACT CONCEPTS
  - Props            : "active" (current category) comes IN, "onChange" is a function passed in.
  - Lifting state up : this component has NO state. The parent (dashboard) owns "cat" and
                       this component just tells the parent when a chip is clicked.
  - Lists and keys   : .map() creates one button per category; key={c} helps React track them.
  - Conditional CSS  : the active chip gets different classes.
*/
import { LayoutGrid, Smartphone, Laptop, Monitor, Headphones, Watch } from 'lucide-react'

export const CATEGORIES = ['Mobiles', 'Laptops', 'Appliances', 'Headphones', 'Watches']
const ICONS = { All: LayoutGrid, Mobiles: Smartphone, Laptops: Laptop, Appliances: Monitor, Headphones, Watches: Watch }

export default function CategoryBar({ active, onChange }) {
  return (
    <div className="flex gap-4 my-3">
      {['All', ...CATEGORIES].map((c) => {
        const Icon = ICONS[c]            // a component stored in a variable
        const on = active === c
        return (
          <button key={c} onClick={() => onChange(c)} className="flex flex-col items-center gap-1 w-14">
            <span className={`w-11 h-11 rounded-full flex items-center justify-center border ${on ? 'bg-blue-600 text-white border-blue-600 scale-110' : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 border-gray-200 dark:border-gray-600'}`}>
              <Icon size={18} />
            </span>
            <span className={`text-xs ${on ? 'text-blue-600' : 'text-gray-600 dark:text-gray-300'}`}>{c}</span>
          </button>
        )
      })}
    </div>
  )
}
