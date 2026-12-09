export function startTimer(seconds, onTick, onFinish) {
  let remaining = seconds;
  onTick(remaining);
  const id = setInterval(() => {
    remaining -= 1;
    onTick(remaining);
    if (remaining <= 0) {
      clearInterval(id);
      onFinish();
    }
  }, 1000);
  return () => clearInterval(id);
}
