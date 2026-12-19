import { useEffect, useState } from 'react';
import { onsitePhotos } from '../../utils/onsiteUtils';

// null means this series is still loading. An empty array means no photos to show.
export default function useProcessPhotos(key) {
  const [series, setSeries] = useState(null);

  useEffect(() => {
    setSeries(null);
    if (!key) return;

    let active = true;
    onsitePhotos(key)
      .then(images => {
        if (active) setSeries({ key, images });
      })
      .catch(() => {
        if (active) setSeries({ key, images: [] });
      });

    return () => { active = false; };
  }, [key]);

  if (!key) return [];
  return series?.key === key ? series.images : null;
}
