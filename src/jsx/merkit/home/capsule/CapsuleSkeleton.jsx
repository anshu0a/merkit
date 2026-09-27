import "../../../../css/merkit/home/capsule-css/mainCapsule.css"

export default function CapsuleSkeleton() {
  return (
    <div className="capsuleSkeleton">

      <div className="capsuleSkeletonImage">
        <div className="sk skeletonProfile"></div>
        <div className="sk skeletonTime"></div>
      </div>

      <div className="capsuleSkeletonContent">

        <div className="sk skeletonTitle"></div>

        <div className="sk skeletonLine"></div>
        <div className="sk skeletonLine"></div>
        <div className="sk skeletonLine"></div>
        <div className="sk skeletonLine short"></div>

        <div className="sk skeletonContain"></div>

        <div className="skeletonButtons">
          <div className="sk skeletonButton"></div>
          <div className="sk skeletonButton map"></div>
        </div>

      </div>

      <div className="skeletonBottom">
        <div className="sk skeletonLike"></div>
        <div className="sk skeletonViews"></div>
      </div>

    </div>
  )
}