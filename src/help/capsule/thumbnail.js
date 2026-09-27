const imgs = [
    "https://res.cloudinary.com/denrzaquu/image/upload/v1790095240/piqsels.com-id-jhypf_xhpgyw.jpg",
    "https://res.cloudinary.com/denrzaquu/image/upload/v1790095240/piqsels.com-id-sjoqq_tldjxg.jpg",
    "https://res.cloudinary.com/denrzaquu/image/upload/v1790095240/piqsels.com-id-jruao_syhxzr.jpg",
    "https://res.cloudinary.com/denrzaquu/image/upload/v1790095239/piqsels.com-id-jfyie_aciczl.jpg"
]


function getOneThumbnail() {
    return imgs[Math.floor(Math.random() * imgs.length)]
}

export { getOneThumbnail }