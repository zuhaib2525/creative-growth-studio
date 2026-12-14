export type Testimonial = {
  id: string;
  label: string;
  src: string;
  poster: string;
  orientation: "portrait" | "landscape";
  duration: string;
  sourceFile: string;
};

export const testimonials: Testimonial[] = [
  { id: "01", label: "Video testimonial", src: "/videos/testimonial-01.mp4", poster: "/images/testimonial-01.webp", orientation: "portrait", duration: "0:30", sourceFile: "cgt-20260807182144-7szdn.mp4" },
  { id: "02", label: "Video testimonial", src: "/videos/testimonial-02.mp4", poster: "/images/testimonial-02.webp", orientation: "landscape", duration: "0:24", sourceFile: "cgt-20260807185452-q6pmm.mp4" },
  { id: "03", label: "Video testimonial", src: "/videos/testimonial-03.mp4", poster: "/images/testimonial-03.webp", orientation: "portrait", duration: "0:20", sourceFile: "cgt-20260807213834-9mwd8.mp4" },
  { id: "04", label: "Video testimonial", src: "/videos/testimonial-04.mp4", poster: "/images/testimonial-04.webp", orientation: "portrait", duration: "0:30", sourceFile: "cgt-20261113054041-mec2z.mp4" },
  { id: "05", label: "Video testimonial", src: "/videos/testimonial-05.mp4", poster: "/images/testimonial-05.webp", orientation: "landscape", duration: "0:18", sourceFile: "isZKGaUF3hrlfLchJsyc.mp4" },
  { id: "06", label: "Video testimonial", src: "/videos/testimonial-06.mp4", poster: "/images/testimonial-06.webp", orientation: "landscape", duration: "0:20", sourceFile: "cgt-20260807151156-nb9g9.mp4" },
  { id: "07", label: "Video testimonial", src: "/videos/testimonial-07.mp4", poster: "/images/testimonial-07.webp", orientation: "landscape", duration: "1:30", sourceFile: "t41oKE3lFunO3vI6TBfc.mp4" },
  { id: "08", label: "Video testimonial", src: "/videos/testimonial-08.mp4", poster: "/images/testimonial-08.webp", orientation: "landscape", duration: "0:16", sourceFile: "cgt-20261001184625-wr6rv.mp4" },
  { id: "09", label: "Video testimonial", src: "/videos/testimonial-09.mp4", poster: "/images/testimonial-09.webp", orientation: "portrait", duration: "0:37", sourceFile: "DcqqVvBrB1YpL7oybXDu.mp4" },
  { id: "10", label: "Video testimonial", src: "/videos/testimonial-10.mp4", poster: "/images/testimonial-10.webp", orientation: "portrait", duration: "0:30", sourceFile: "03Rcha3wM1s0haX5AkZ2.mp4" },
  { id: "11", label: "Video testimonial", src: "/videos/testimonial-11.mp4", poster: "/images/testimonial-11.webp", orientation: "portrait", duration: "0:12", sourceFile: "02178155622877400000000000000000000ffffc0a870455556d5.mp4" },
  { id: "12", label: "Video testimonial", src: "/videos/testimonial-12.mp4", poster: "/images/testimonial-12.webp", orientation: "landscape", duration: "0:45", sourceFile: "OHF3LBRSPlpDJwkNtwno.mp4" },
  { id: "13", label: "Video testimonial", src: "/videos/testimonial-13.mp4", poster: "/images/testimonial-13.webp", orientation: "portrait", duration: "0:24", sourceFile: "cgt-20260808235136-lxzbh.mp4" },
  { id: "14", label: "Video testimonial", src: "/videos/testimonial-14.mp4", poster: "/images/testimonial-14.webp", orientation: "portrait", duration: "1:10", sourceFile: "072c8a7a-918f-4ef8-8941-74574fe3680b.mp4" },
];
