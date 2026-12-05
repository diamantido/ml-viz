//import React from "react";

import { useEffect, useState } from "react";
import Chart from "../components/Chart";
import type { LinearParams, Point } from "../types";

interface DataButtonProps {
  limits: {
    xMin: number;
    xMax: number;
    yMin: number;
    yMax: number;
  };
  onUpdateData: (newData: Point[]) => void;
  onUpdateFit: (newFit: LinearParams) => void;
  onUpdateError: (newError: number | undefined) => void;
}

interface ErrorButtonProps {
  data?: Point[];
  fit?: LinearParams;
  onUpdateError: (newError: number) => void;
}

interface FitButtonProps {
  auto: boolean;
  running: boolean;
  onUpdateRunning: (newRunning: boolean) => void;
  stepFit: () => void;
}

interface StepSliderProps {
  min: number;
  max: number;
  initialValue: number;
  onChange: (newValue: number) => void;
}

const DataButton = ({
  limits,
  onUpdateData,
  onUpdateFit,
  onUpdateError,
}: DataButtonProps) => {
  return (
    <button
      className="counter"
      onClick={() => {
        const points: Point[] = [];
        const m = (Math.random() - 0.5) * (limits.yMax - limits.yMin) * 0.1;
        const b =
          (Math.random() - 0.5) * (limits.yMax - limits.yMin) * 0.2 +
          (limits.yMax - limits.yMin) / 2;
        for (let i = 0; i < 10; i++) {
          const x = (limits.xMax - limits.xMin) * Math.random() + limits.xMin;
          const y =
            m * x + b + Math.random() * (limits.yMax - limits.yMin) * 0.15;
          points.push({ x: x, y: y });
        }
        onUpdateData(points);
        const slope = (Math.random() - 0.5) * 10;
        const intercept =
          Math.random() * (limits.yMax - limits.yMin) + limits.yMin;
        onUpdateFit({ slope: slope, intercept: intercept });
        onUpdateError(undefined);
      }}
    >
      Randomize
    </button>
  );
};

const ErrorButton = ({ onUpdateError, data, fit }: ErrorButtonProps) => {
  return (
    <button
      className="counter"
      onClick={() => {
        if (data && fit) {
          let total = 0;
          data.forEach((d, _) => {
            total += (d.x * fit.slope + fit.intercept - d.y) ** 2;
          });
          onUpdateError(total);
        }
      }}
    >
      Check Error
    </button>
  );
};

const FitButton = ({
  auto,
  running,
  onUpdateRunning,
  stepFit,
}: FitButtonProps) => {
  return (
    <button
      className="counter"
      onClick={async () => {
        if (auto && running) {
          onUpdateRunning(false);
        } else if (auto && !running) {
          onUpdateRunning(true);
        } else {
          stepFit();
        }
      }}
    >
      {running ? "Stop" : "Step Fit"}
    </button>
  );
};

const LogSlider = ({ min, max, initialValue, onChange }: StepSliderProps) => {
  const [position, setPosition] = useState<number>(initialValue);

  const logToRaw = (value: number) => {
    return 10 ** value;
  };

  const handleSliderUpdate = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(e.target.value);
    setPosition(value);
    onChange(logToRaw(value));
  };

  return (
    <span className="flex justify-center gap-3">
      {logToRaw(min).toExponential()}
      <input
        type="range"
        min={min}
        max={max}
        step={1.0}
        value={position}
        onChange={handleSliderUpdate}
      />
      {logToRaw(max)}
    </span>
  );
};

const LinearRegression = () => {
  const [data, setData] = useState<Point[]>([]);
  const [fit, setFit] = useState<LinearParams>({ slope: 0, intercept: 0 });
  const [error, setError] = useState<number>();
  const [step, setStep] = useState<number>(1);
  const [auto, setAuto] = useState<boolean>(false);
  const [running, setRunning] = useState<boolean>(false);

  const limits = { xMin: 0, xMax: 10, yMin: 0, yMax: 100 };

  const stepFit = async () => {
    if (data && fit) {
      let { slope, intercept } = fit;
      let dm = 0;
      let db = 0;
      data.forEach((d, _) => {
        dm +=
          2 * fit.slope * d.x ** 2 + 2 * d.x * fit.intercept - 2 * d.x * d.y;
        db += 2 * fit.slope * d.x + 2 * fit.intercept - 2 * d.y;
      });
      slope -= step * dm;
      intercept -= step * db;
      setFit({
        slope: slope,
        intercept: intercept,
      });
      let total = 0;
      data.forEach((d, _) => {
        total += (d.x * slope + intercept - d.y) ** 2;
      });
      setError(total);
      return { dm: dm, db: db, total: total };
    } else {
      return { dm: 0, db: 0, total: error };
    }
  };

  useEffect(() => {
    if (auto) {
      const autoTimer = setInterval(async () => {
        console.log("firing...");
        const { dm, db, total } = await stepFit();
        setFit((prev) => ({
          ...prev,
          slope: prev.slope - dm * step,
          intercept: prev.intercept - db * step,
        }));
        setError(total);
        if (Math.abs(dm) < 0.1) {
          setAuto(false);
        }
      }, 200);

      return () => {
        clearInterval(autoTimer);
      };
    }
  }, [auto]);

  return (
    <div>
      <h1>Linear Regression</h1>
      <p>This is the Linear Regression page of ML-Viz.</p>
      <div className="flex justify-between gap-5">
        <div className="flex justify-center gap-3">
          <Chart
            width={500}
            height={500}
            limits={limits}
            data={data ?? []}
            fit={fit}
            error={error}
          />
          <div id="values" className="flex flex-col justify-center gap-3">
            <div className="flex flex-col gap-1">
              <span>Slope: {fit?.slope.toFixed(3)}</span>
              <span>Intercept: {fit?.intercept.toFixed(3)}</span>
              <span>Error: {error?.toFixed(3)}</span>
              <span>Auto? {String(auto)} </span>
            </div>
            <div className="flex flex-col gap-1">
              <span>Step: {step.toExponential()}</span>
              <LogSlider
                min={-6}
                max={0}
                initialValue={1}
                onChange={(newStep) => setStep(newStep)}
              />
            </div>
            <div className="flex justify-center align-center p-5 gap-3">
              <DataButton
                limits={limits}
                onUpdateData={(newData) => setData(newData)}
                onUpdateFit={(newFit) => setFit(newFit)}
                onUpdateError={(newError) => setError(newError)}
              />
              <ErrorButton
                data={data}
                fit={fit}
                onUpdateError={(newError) => setError(newError)}
              />
              <FitButton
                auto={auto}
                running={running}
                onUpdateRunning={(newRunning) => setRunning(newRunning)}
                stepFit={() => stepFit()}
              />
              <button
                role="switch"
                aria-checked={auto}
                onClick={() => setAuto(!auto)}
                className={`relative inline-flex w-11 h-6 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${
                  auto ? "bg-(--accent)" : "bg-gray-200"
                }`}
              >
                <span
                  className={`w-5 h-5 bg-(--bg) rounded-full ${auto ? "translate-x-5" : ""} transition ease-in-out duration-200 shadow-[0 1px 3px]-black`}
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LinearRegression;
