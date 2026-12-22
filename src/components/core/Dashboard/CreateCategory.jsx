import { useEffect, useState } from "react"
import { toast } from "react-hot-toast"
import { useSelector } from "react-redux"

import { apiConnector } from "../../../services/apiConnector"
import { categories } from "../../../services/apis"

export default function CreateCategory() {
  const { token } = useSelector((state) => state.auth)
  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [loading, setLoading] = useState(false)
  const [allCategories, setAllCategories] = useState([])

  const fetchCategories = async () => {
    try {
      const res = await apiConnector("GET", categories.CATEGORIES_API)
      if (res?.data?.success) {
        setAllCategories(res.data.data || [])
      }
    } catch (error) {
      console.error("Failed to fetch categories:", error)
    }
  }

  useEffect(() => {
    fetchCategories()
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!name.trim()) {
      toast.error("Category name is required")
      return
    }
    setLoading(true)
    const toastId = toast.loading("Creating category...")
    try {
      const res = await apiConnector(
        "POST",
        categories.CREATE_CATEGORY_API,
        { name: name.trim(), description: description.trim() },
        { Authorization: `Bearer ${token}` }
      )
      if (res?.data?.success) {
        toast.success("Category created successfully")
        setName("")
        setDescription("")
        fetchCategories()
      } else {
        toast.error(res?.data?.message || "Could not create category")
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Failed to create category"
      )
    }
    toast.dismiss(toastId)
    setLoading(false)
  }

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-medium text-richblack-5">
        Manage Categories
      </h1>

      <form
        onSubmit={handleSubmit}
        className="max-w-xl space-y-5 rounded-md border border-richblack-700 bg-richblack-800 p-6"
      >
        <div className="flex flex-col space-y-2">
          <label htmlFor="categoryName" className="text-sm text-richblack-5">
            Category Name <sup className="text-pink-200">*</sup>
          </label>
          <input
            id="categoryName"
            type="text"
            placeholder="e.g. Web Development"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="form-style w-full"
            required
          />
        </div>

        <div className="flex flex-col space-y-2">
          <label
            htmlFor="categoryDescription"
            className="text-sm text-richblack-5"
          >
            Description
          </label>
          <textarea
            id="categoryDescription"
            rows={3}
            placeholder="Short description for this category"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="form-style w-full resize-none"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="cursor-pointer rounded-md bg-yellow-50 px-5 py-2 font-semibold text-richblack-900 disabled:opacity-60"
        >
          {loading ? "Creating..." : "Create Category"}
        </button>
      </form>

      <div className="space-y-3">
        <h2 className="text-xl font-medium text-richblack-5">
          Existing Categories ({allCategories.length})
        </h2>
        {allCategories.length === 0 ? (
          <p className="text-richblack-300">No categories yet.</p>
        ) : (
          <div className="grid max-w-3xl gap-3">
            {allCategories.map((cat) => (
              <div
                key={cat._id}
                className="rounded-md border border-richblack-700 bg-richblack-800 p-4"
              >
                <p className="font-semibold text-richblack-5">{cat.name}</p>
                {cat.description && (
                  <p className="mt-1 text-sm text-richblack-300">
                    {cat.description}
                  </p>
                )}
                <p className="mt-2 text-xs text-richblack-400">
                  Courses: {cat.courses?.length || 0}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
