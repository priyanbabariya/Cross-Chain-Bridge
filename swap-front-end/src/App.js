import './App.css';
import { WagmiProvider } from 'wagmi';
import {config} from "./wagmiConfig";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import '@rainbow-me/rainbowkit/styles.css';

import {
  getDefaultConfig,
  RainbowKitProvider,
} from '@rainbow-me/rainbowkit';
import {
  mainnet,
  polygon,
  optimism,
  arbitrum,
  base,
} from 'wagmi/chains';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import Lock from './component/lock';


function App() {

  const queryClient = new QueryClient()

  return (
    <div className="App">
     <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider>
          <ConnectButton />
          <Lock/>
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
    </div>
  );
}

export default App;
