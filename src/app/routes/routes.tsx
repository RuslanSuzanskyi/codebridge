import { Routes, Route } from "react-router-dom"
import Home from "../../pages/home/Home"
import { lazy, Suspense } from "react"
import NotFound from "../../pages/notFound/NotFound"
import Layout from "../../shared/ui/layout/Layout"
const Article = lazy(() => import('../../pages/article/Article'))

export default function AppRoutes() {
  return (
    <Suspense fallback={<div>Loading page...</div>}>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/article/:id" element={<Article />} />
          <Route path="*" element={<NotFound />} />  
        </Route>
      </Routes>  
    </Suspense>
  )
}
