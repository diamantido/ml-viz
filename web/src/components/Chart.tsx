import { scaleLinear } from "d3";
import { XAxis, YAxis } from "./Axes";
import type { LinearParams, Point } from "../types";

type ChartProps = {
  width: number;
  height: number;
  limits: {
    xMin: number;
    xMax: number;
    yMin: number;
    yMax: number;
  };
  data: Point[];
  fit?: LinearParams;
  error?: number;
};

const MARGIN = { top: 30, right: 30, bottom: 50, left: 50 };

const Chart = ({ width, height, limits, data, fit, error }: ChartProps) => {
  const boundsWidth = width - MARGIN.right - MARGIN.left;
  const boundsHeight = height - MARGIN.top - MARGIN.bottom;
  const xScale = scaleLinear()
    .domain([limits.xMin, limits.xMax])
    .range([0, boundsWidth]);
  const yScale = scaleLinear()
    .domain([limits.yMin, limits.yMax])
    .range([boundsHeight, 0]);

  const allShapes = data.map((d, i) => {
    return (
      <circle
        key={i}
        r={3}
        cx={xScale(d.x)}
        cy={yScale(d.y)}
        opacity={1}
        stroke="var(--accent-border)"
        fill="var(--accent)"
        fillOpacity={0.9}
        strokeWidth={1}
      />
    );
  });

  const fitLine = () => {
    if (fit) {
      let x1 = limits.xMin;
      let x2 = limits.xMax;
      let y1 = limits.xMin * fit.slope + fit.intercept;
      let y2 = limits.xMax * fit.slope + fit.intercept;

      if (y1 < limits.yMin) {
        y1 = limits.yMin;
        x1 = (limits.yMin - fit.intercept) / fit.slope;
      } else if (y1 > limits.yMax) {
        y1 = limits.yMax;
        x1 = (limits.yMax - fit.intercept) / fit.slope;
      }

      if (y2 < limits.yMin) {
        y2 = limits.yMin;
        x2 = (limits.yMin - fit.intercept) / fit.slope;
      } else if (y2 > limits.yMax) {
        y2 = limits.yMax;
        x2 = (limits.yMax - fit.intercept) / fit.slope;
      }

      return (
        <line
          x1={xScale(x1)}
          x2={xScale(x2)}
          y1={yScale(y1)}
          y2={yScale(y2)}
          stroke="var(--text-h)"
          strokeWidth={1.5}
        />
      );
    }
  };

  const errorLines = () => {
    if (data && fit) {
      return (
        <>
          {data.map((d, i) => {
            return (
              <line
                key={i}
                x1={xScale(d.x)}
                x2={xScale(d.x)}
                y1={yScale(
                  Math.min(
                    Math.max(limits.yMin, fit.slope * d.x + fit.intercept),
                    limits.yMax,
                  ),
                )}
                y2={yScale(d.y)}
                className="error"
              />
            );
          })}
        </>
      );
    }
  };

  return (
    <>
      <div className="chart-wrapper">
        <svg width={width} height={height} shapeRendering={"crispEdges"}>
          <g
            width={boundsWidth}
            height={boundsHeight}
            transform={`translate(${[MARGIN.left, MARGIN.top].join(",")})`}
            overflow={"visible"}
          >
            <YAxis scale={yScale} pixelsPerTick={60} />
            <g transform={`translate(0, ${boundsHeight})`}>
              <XAxis scale={xScale} pixelsPerTick={60} />
            </g>
            {allShapes}
            {fit && fitLine()}
            {error && error > 0 && errorLines()}
          </g>
        </svg>
      </div>
    </>
  );
};

export default Chart;
