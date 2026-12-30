import { useEffect, useState } from "react";

const loadImageAsync = (
  request: { imageUrl: string; width: number } & Record<string, unknown>,
): Promise<{ image: HTMLImageElement; imageUrl: string }> => {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => {
      const naturalWidth = image.width;
      const naturalHeight = image.height;
      image.width = request.width;
      image.height = (request.width * naturalHeight) / naturalWidth;
      resolve({ image, imageUrl: request.imageUrl });
    };
    image.onerror = reject;
    image.src = request.imageUrl;
  });
};

type Request = {
  imageUrl: string;
  width: number;
}[];

export const useListImages = (request: Request) => {
  const [data, setData] = useState<Awaited<ReturnType<typeof loadImageAsync>>[]>([]);

  useEffect(() => {
    (async () => {
      try {
        const images = await Promise.all(request.map(({ imageUrl, width }) => loadImageAsync({ imageUrl, width })));
        setData(images);
      } catch (error) {
        throw new Error("Failed to load images", { cause: error });
      }
    })();
  }, [request.map]);

  return data;
};
