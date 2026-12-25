export const setProgress = (setLoading: (value: number) => void) => {
  let percent = 0;
  let interval = window.setInterval(() => {
    if (percent <= 50) {
      percent += Math.round(Math.random() * 5);
      setLoading(percent);
    } else {
      window.clearInterval(interval);
      interval = window.setInterval(() => {
        percent += Math.round(Math.random());
        setLoading(percent);
        if (percent > 91) window.clearInterval(interval);
      }, 2000);
    }
  }, 100);
  const stop = () => window.clearInterval(interval);
  const clear = () => { stop(); setLoading(100); };
  const loaded = () => new Promise<number>((resolve) => {
    window.clearInterval(interval);
    interval = window.setInterval(() => {
      if (percent < 100) { percent += 1; setLoading(percent); }
      else { window.clearInterval(interval); resolve(percent); }
    }, 2);
  });
  return { loaded, get percent() { return percent; }, clear, stop };
};
