import "../../../../css/merkit/home/capsule-css/mainCapsule.css"
import { useState, useEffect, useRef } from "react"
import api from "../../../../help/api"

import OneCapsule from "./OneCapsule"
import CapsuleSkeleton from "./CapsuleSkeleton"

const backEnd = import.meta.env.VITE_BACKEND_SERVER;

export default function AllCapsule() {

  const [data, setData] = useState([])
  const [extra, setExtra] = useState({
    page: 0,
    pageSize: 5,
    loading: false,
    hasMore: true
  })
  const loadingRef = useRef(false)

  useEffect(() => {
    getData()
  }, [])

  async function getData() {
    if (loadingRef.current || !extra.hasMore) return
    loadingRef.current = true
    setExtra(pre => ({ ...pre, loading: true }))
    try {
      const res = await api.get(`${backEnd}/capsule?page=${extra.page}&size=${extra.pageSize}`)

      const pageData = res.data
      setData(pre => [...pre, ...pageData.content])
      setExtra(pre => ({ ...pre, page: pre.page + 1, hasMore: !pageData.last }))

    } catch (e) {
      console.log(e)

    } finally {
      loadingRef.current = false
      setExtra(pre => ({ ...pre, loading: false }))
    }
  }

  return (
    <div className="allCapsule isFlex wd">
      {
        extra.loading ?
          <>
            <CapsuleSkeleton />
            <CapsuleSkeleton />
          </>
          :
          data.length !== 0 ?
            <>
              {
                data.map(one => (
                  <OneCapsule key={one.id} data={one} />
                ))
              }
              {
                extra.hasMore && (
                  <button onClick={getData} disabled={extra.loading}  >
                    {extra.loading ? "Loading..." : "Load More"}
                  </button>
                )
              }
            </>
            :
            <div className="imgBox wd isFlex">
              <img className="img" src="/svg/capsule/empty.svg" alt="" />
              <p className="wd flow">Empty Capsule</p>
            </div>

      }
    </div>
  )
}