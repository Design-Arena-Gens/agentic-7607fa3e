'use client';

import { Switch } from '@headlessui/react';
import { useState } from 'react';

interface ControlCenterProps {
  open: boolean;
}

export default function ControlCenter({ open }: ControlCenterProps) {
  const [wifiOn, setWifiOn] = useState(true);
  const [bluetoothOn, setBluetoothOn] = useState(true);
  const [focusOn, setFocusOn] = useState(false);

  if (!open) {
    return null;
  }

  return (
    <div className="fixed right-6 top-12 z-[950] w-80 rounded-3xl border border-white/10 bg-black/60 p-5 backdrop-blur-[40px] shadow-window space-y-4">
      <div className="flex items-center justify-between">
        <div className="text-sm text-white/60">Control Center</div>
        <div className="text-[10px] uppercase tracking-[0.4em] text-white/35">macOS</div>
      </div>
      <div className="space-y-3">
        <ToggleCard label="Wi-Fi" description="Connected to Element" value={wifiOn} onChange={setWifiOn} />
        <ToggleCard
          label="Bluetooth"
          description={bluetoothOn ? 'AirPods Pro' : 'Off'}
          value={bluetoothOn}
          onChange={setBluetoothOn}
        />
        <ToggleCard label="Focus" description={focusOn ? 'Engaged' : 'Off'} value={focusOn} onChange={setFocusOn} />
      </div>
      <div className="rounded-2xl bg-white/5 border border-white/10 p-4 space-y-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-white/40">Brightness</p>
          <div className="mt-3 h-2 rounded-full bg-white/15">
            <div className="h-full w-[68%] rounded-full bg-white/90" />
          </div>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-white/40">Volume</p>
          <div className="mt-3 h-2 rounded-full bg-white/15">
            <div className="h-full w-[46%] rounded-full bg-macosBlue" />
          </div>
        </div>
      </div>
      <div className="rounded-2xl bg-gradient-to-br from-white/10 via-white/5 to-white/15 border border-white/10 p-4">
        <p className="text-xs uppercase tracking-[0.3em] text-white/40">Playback</p>
        <p className="text-sm font-semibold text-white">Aurora Bloom · Luna Aria</p>
        <div className="mt-3 h-1.5 rounded-full bg-white/15">
          <div className="h-full w-[42%] rounded-full bg-white" />
        </div>
      </div>
    </div>
  );
}

interface ToggleCardProps {
  label: string;
  description: string;
  value: boolean;
  onChange: (state: boolean) => void;
}

function ToggleCard({ label, description, value, onChange }: ToggleCardProps) {
  return (
    <div className="flex items-center justify-between rounded-2xl bg-white/5 px-4 py-3 border border-white/10">
      <div>
        <p className="text-sm font-semibold text-white/85">{label}</p>
        <p className="text-xs text-white/45">{description}</p>
      </div>
      <Switch
        checked={value}
        onChange={onChange}
        className={`inline-flex h-6 w-11 items-center rounded-full transition ${value ? 'bg-macosBlue/90' : 'bg-white/20'}`}
      >
        <span
          className={`inline-block h-5 w-5 transform rounded-full bg-white transition ${value ? 'translate-x-5' : 'translate-x-1'}`}
        />
      </Switch>
    </div>
  );
}
