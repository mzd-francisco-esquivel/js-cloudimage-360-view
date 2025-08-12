import { loadImageAsPromise } from './load-image-as-promise';


export const loadImagesRelativeToContainerSize = (imagesSrcs, cb, index = 0) => {
  const imageSrc = imagesSrcs[index];

  imagesSrcs.forEach(function (imageSrc, index) {
    const image = new Image();
    image.src = imageSrc;

    const onImageLoad = () => cb(image, index);

    image.onload = onImageLoad
    image.onerror = onImageLoad
  });
};
