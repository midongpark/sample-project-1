const imageContainer = document.getElementById('image-container'); 
const researchImg = document.getElementById('research-img'); 
const imageCaption = document.getElementById('image-caption');

function showImage(imageNumber) {
    let imageSrc;
    let captionText;

    if (imageNumber === 1) {
        imageSrc = 'image_01.jpg'; 
        captionText = '주사 전 환자의 심장 기저부 단축도.' + '<br>' + '중격벽에서 조직 증강이 지연된 경우로, 지연된 조직 조영은 흉터가 생긴 조직에 해당하며 손상되지 않은 조직보다 밝게 보인다.';
    } else if (imageNumber === 2) {
        imageSrc = 'image_02.jpg';
        captionText = '주사 후 환자의 심장 기저부 단축도.' + '<br>' + '흉터 질량이 크게 감소했다.';
    } else {
        return; 
    }
    
    researchImg.src = imageSrc; 
    
    imageContainer.style.display = 'block'; 

    imageCaption.innerHTML = captionText; 
    imageCaption.style.display = 'block';
}

