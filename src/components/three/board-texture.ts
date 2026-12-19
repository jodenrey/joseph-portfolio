import { CanvasTexture } from "three";

// Etch the traces and inlaid code mark once, in board coordinates.
export function boardTexture(cover: boolean) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  const ctx = canvas.getContext("2d")!;
  ctx.translate(512, 512);
  ctx.lineJoin = "round";
  ctx.lineCap = "round";

  function trace(points: number[][], width: number, color: string) {
    ctx.beginPath();
    for (const [x, y] of points) ctx.lineTo(x, y);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  }

  function via(x: number, y: number, radius: number, color: string) {
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  }

  for (let side = 0; side < 4; side++) {
    ctx.rotate(Math.PI / 2);
    via(417, 417, 13, "#000a19");
    via(417, 417, 10, "#a9dcff");
    via(417, 417, 8, "#0c2650");
    trace(
      [
        [414, 420],
        [420, 414],
      ],
      3,
      "#79aadd",
    );
    for (let i = 0; i < 32; i++) {
      const x = i * 16 - 248;
      trace(
        [
          [x, 456],
          [x, i % 4 ? 462 : 470],
        ],
        2,
        "#9fdbffac",
      );
    }
    if (cover) {
      for (const x of [-354, 354]) {
        trace(
          [
            [x - 12, 354],
            [x + 12, 354],
          ],
          3,
          "#b3eaffcc",
        );
        trace(
          [
            [x, 342],
            [x, 366],
          ],
          3,
          "#b3eaffcc",
        );
      }
      for (let i = 0; i < 8; i++) {
        for (let j = 0; j < 5; j++)
          via(i * 15 + 215, j * 15 + 396, 1.7, "#93dcff88");
      }
      continue;
    }

    for (let i = 0; i < 26; i++) {
      const x = (i - 12.5) * 12;
      const y = 170 + Math.round(Math.abs(i - 12.5)) * 4;
      const end = 280 + ((i * 37 + side * 13) % 146);
      const offset = Math.sign(x) * Math.min(Math.abs(x) * 0.86, end - y - 12);
      const color =
        (i + side) % 5 === 0 ? "#77f8ff" : i % 3 === 0 ? "#029bff" : "#3276bc";
      trace(
        [
          [x, 135],
          [x, y],
          [x + offset, y + Math.abs(offset)],
          [x + offset, end],
        ],
        2,
        color,
      );
      via(x + offset, end, 3.6, color);
      via(x + offset, end, 1.6, "#09152b");
    }
    for (let i = 0; i < 8; i++) {
      const x = 345 + i * 12;
      trace(
        [
          [x, 55],
          [x, 250],
          [x - 90, 340],
          [x - 90, 416],
        ],
        2,
        "#479dd6",
      );
      via(x - 90, 416, 3, "#85dcff");
    }
    for (let i = 0; i < 3; i++) {
      const x = i * 93 - 124;
      ctx.fillStyle = "#030915";
      ctx.fillRect(x, 345, 66, 68);
      for (let j = 0; j < 6; j++) {
        ctx.fillStyle = "#8da7bc";
        ctx.fillRect(x + j * 11 + 3, 335, 5, 14);
        ctx.fillRect(x + j * 11 + 3, 408, 5, 14);
      }
    }
  }
  if (cover) {
    ctx.rotate(-0.38);
    const mark = [
      [
        [102, -110],
        [212, 0],
        [102, 110],
      ],
      [
        [-102, -110],
        [-212, 0],
        [-102, 110],
      ],
      [
        [46, -171],
        [-46, 171],
      ],
    ];
    ctx.shadowColor = "#009dff";
    ctx.shadowBlur = 68;
    for (const points of mark) trace(points, 51, "#009bff");
    ctx.shadowBlur = 22;
    for (const points of mark) trace(points, 43, "#8ffbff");
    ctx.shadowBlur = 0;
    for (const points of mark) trace(points, 34, "#edffff");
  }
  const map = new CanvasTexture(canvas);
  map.anisotropy = 4;
  return map;
}
