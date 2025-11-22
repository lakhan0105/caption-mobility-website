export function Autoplay(interval = 4000) {
  return (embla) => {
    let timer;

    const play = () => {
      stop();
      timer = setInterval(() => {
        if (!embla.canScrollNext()) {
          embla.scrollTo(0);
        } else {
          embla.scrollNext();
        }
      }, interval);
    };

    const stop = () => clearInterval(timer);

    embla.on("pointerDown", stop); // stop autoplay while dragging
    embla.on("pointerUp", play);
    embla.on("init", play);
    embla.on("destroy", stop);
  };
}
