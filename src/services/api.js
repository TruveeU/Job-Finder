import axios from "axios"

export const fetchJobs = async () => {

  const res = await axios.get(
    "https://dummyjson.com/products"
  )

  return res.data
}