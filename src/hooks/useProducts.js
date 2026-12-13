/*
  CUSTOM HOOK  (a function whose name starts with "use" and that uses other hooks)
  Both dashboards need "load products from the API", so the logic is written ONCE here
  and reused. This is how React shares logic (components share UI, hooks share logic).

  REACT CONCEPTS: useState, useEffect, useCallback (keeps the same function between renders).
*/
import { useCallback, useEffect, useState } from 'react'
import { productApi } from '../api/mockApi.js'

export default function useProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  // useCallback: reload is created once, so it is safe to put in the useEffect dependency list
  const reload = useCallback(async () => {
    setLoading(true)
    setProducts(await productApi.getAll())
    setLoading(false)
  }, [])

  // runs once after the first render (dependency list only has "reload", which never changes)
  useEffect(() => { reload() }, [reload])

  return { products, loading, reload }
}
