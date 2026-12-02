import {
  Card,
  ImagePlaceholder,
  TextPlaceholder,
} from "./ServiceCardSkeleton.styles";

export default function ServiceCardSkeleton() {
  return (
    <Card aria-hidden="true">
      <ImagePlaceholder />
      <TextPlaceholder $width="75%" />
      <TextPlaceholder $width="45%" />
      <TextPlaceholder $width="30%" />
    </Card>
  );
}
