export interface CoinFlightStart {
  x: number;
  y: number;
}

export interface CoinFlightOptions {
  from: CoinFlightStart;
  amount: number;
  coinCount?: number;
}

export interface CoinsContextValue {
  total: number;
  registerTarget: (element: HTMLElement | null) => void;
  triggerFlight: (options: CoinFlightOptions) => void;
}

