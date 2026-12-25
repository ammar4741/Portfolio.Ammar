/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  PropsWithChildren,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import Loading from "../components/Loading";
import { setProgress } from "../components/utils/loadingProgress";

interface LoadingType {
  isLoading: boolean;
  setIsLoading: (state: boolean) => void;
  setLoading: (percent: number) => void;
}

export const LoadingContext = createContext<LoadingType | null>(null);

export const LoadingProvider = ({ children }: PropsWithChildren) => {
  const [isLoading, setIsLoading] = useState(true);
  const [loading, setLoadingState] = useState(0);

  // Progress only ever moves forward: several writers report it (this
  // provider and the 3D scene), and a late writer must not drag the
  // percentage back down after it has reached 100.
  const setLoading = useCallback((percent: number) => {
    setLoadingState((previous) =>
      Math.max(previous, Math.min(100, percent))
    );
  }, []);

  // Start the progress here, not in the 3D scene: if WebGL is unavailable
  // or the model never arrives, the visitor must still not be trapped on
  // the loading screen. The scene reports completion sooner when it can.
  useEffect(() => {
    const progress = setProgress(setLoading);
    const failsafe = window.setTimeout(() => progress.clear(), 12000);
    return () => {
      window.clearTimeout(failsafe);
      progress.stop();
    };
  }, [setLoading]);

  const value = {
    isLoading,
    setIsLoading,
    setLoading,
  };
  return (
    <LoadingContext.Provider value={value as LoadingType}>
      {isLoading && <Loading percent={loading} />}
      <main className="main-body max-w-[100vw] overflow-x-hidden opacity-100 [transition:0.3s]">{children}</main>
    </LoadingContext.Provider>
  );
};

export const useLoading = () => {
  const context = useContext(LoadingContext);
  if (!context) {
    throw new Error("useLoading must be used within a LoadingProvider");
  }
  return context;
};
