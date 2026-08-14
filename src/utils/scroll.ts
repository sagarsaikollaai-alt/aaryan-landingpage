export const scrollToCourses = (onComplete?: () => void) => {
  const element = document.getElementById('courses');
  if (!element) {
    if (onComplete) onComplete();
    return;
  }

  const HEADER_OFFSET = 90; // Top offset in px to account for sticky header
  const rect = element.getBoundingClientRect();
  const targetY = window.scrollY + rect.top - HEADER_OFFSET;

  // Check if the user is already positioned at the Courses section
  const isAlreadyAtCourses = Math.abs(window.scrollY - targetY) < 35;

  // Always trigger subtle neon green highlight animation
  window.dispatchEvent(new CustomEvent('highlight-courses'));

  if (isAlreadyAtCourses) {
    if (onComplete) onComplete();
    return;
  }

  // Update hash cleanly without page jumps
  if (window.location.hash !== '#courses') {
    window.history.pushState(null, '', '#courses');
  }

  const startY = window.scrollY;
  const distance = targetY - startY;
  const duration = 900; // 900ms smooth scroll animation
  let startTime: number | null = null;

  // Ease-in-out cubic timing function
  const easeInOutCubic = (t: number): number => {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  };

  const animate = (currentTime: number) => {
    if (!startTime) startTime = currentTime;
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const easedProgress = easeInOutCubic(progress);

    window.scrollTo(0, startY + distance * easedProgress);

    if (elapsed < duration) {
      requestAnimationFrame(animate);
    } else {
      if (onComplete) {
        onComplete();
      }
    }
  };

  requestAnimationFrame(animate);
};
