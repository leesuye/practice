document.addEventListener('DOMContentLoaded', () => {
    const timelineItems = document.querySelectorAll('.timeline-item');
    const timelineLine = document.querySelector('.timeline-line');
    
    let currentIndex = 0;  // 현재까지 채워진 아이템의 인덱스
    let filledHeight = 0;  // 선이 채워진 총 높이
    
    // 각 아이템의 높이들을 배열로 저장
    const itemHeights = Array.from(timelineItems).map(item => item.offsetHeight);
    const itemOffsets = Array.from(timelineItems).map(item => item.offsetTop);
    
    // 페이지 로드 시 첫 번째 아이템까지만 선이 채워져 있도록 초기화
    if (timelineLine) {
        timelineLine.style.height = `0px`;  // 처음에 선은 0px로 초기화
    }

    // 스크롤 이벤트 처리
    window.addEventListener('scroll', () => {
        const scrollPosition = window.scrollY; // 현재 스크롤 위치
        
        // 각 아이템의 위치를 체크하고, 그 아이템의 선을 채우기
        timelineItems.forEach((item, index) => {
            const itemBottom = itemOffsets[index] + itemHeights[index];
            
            // 스크롤이 각 아이템에 도달했을 때
            if (scrollPosition >= itemOffsets[index] && scrollPosition < itemBottom) {
                if (index > currentIndex) {
                    // 스크롤 위치에 맞춰서 선을 채움
                    filledHeight += itemHeights[index];
                    currentIndex = index;
                    updateTimelineLine(filledHeight);
                }
            }
        });

        // 위로 스크롤 시 선을 줄여주는 로직
        if (scrollPosition < itemOffsets[currentIndex]) {
            filledHeight -= itemHeights[currentIndex];
            currentIndex--;
            updateTimelineLine(filledHeight);
        }
    });
    
    // 타임라인 선의 높이를 갱신하는 함수
    function updateTimelineLine(height) {
        if (timelineLine) {
            timelineLine.style.height = `${Math.min(height, getMaxHeight())}px`;
        }
    }

    // 타임라인의 최대 높이를 계산 (마지막 아이템까지 포함)
    function getMaxHeight() {
        return itemOffsets[itemOffsets.length - 1] + itemHeights[itemHeights.length - 1];
    }
});
