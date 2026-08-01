import classNames from "classnames";

import "../../styles/image-viewer.css";

interface ImageViewerProps {
  imageUrl: string;
  visible: string;
  onClose: () => void;
}

export function ImageViewer({ imageUrl, visible, onClose }: ImageViewerProps) {
  return (
    <div className={classNames("overlay", visible)} onClick={onClose}>
      <div className="image-viewer">
        <img src={imageUrl} alt={imageUrl} />
      </div>
    </div>
  );
}
