import { IoMdArrowBack } from 'react-icons/io';
import { useSettings } from '../hooks/useSettings';
import { useUpdateSettingsAction } from '../hooks/useUpdateSettingsAction';
import type { Settings } from '../types';
import { Button } from './Button';
import { WalledFrame } from './WalledFrame';

export function Settings({ onClose }: { onClose?: () => void }) {
  const settings = useSettings();
  const updateSettings = useUpdateSettingsAction();

  const handleSettingsChange = (key: keyof typeof settings) => () => {
    const newSettings = {
      ...settings,
      [key]: !settings[key],
    };
    updateSettings(newSettings);
  };

  const handleSpeedChange = () => {
    const newSettings: Settings = {
      ...settings,
      movementSpeed:
        settings.movementSpeed === 3
          ? 1
          : ((settings.movementSpeed + 1) as Settings['movementSpeed']),
    };
    updateSettings(newSettings);
  };

  return (
    <WalledFrame className="p-4">
      <div className="flex items-center gap-2 mb-4">
        <div className="">
          <Button type="button" size="sm" onClick={onClose}>
            <IoMdArrowBack className="size-4" />
          </Button>
        </div>
        <h2 className="flex-1 text-xl text-center">Settings</h2>
        <div className="w-8">{/* spacer */}</div>
      </div>

      <div className="mt-4 flex flex-col gap-4">
        <div className="flex items-start gap-4">
          <div className="flex-1 text-left">
            <label htmlFor="instant-roll" className="text-lg">
              Instant Roll
            </label>
            <p className="text-sm text-stone-500 dark:text-stone-400">
              Skips rolling animation for faster rolls.
            </p>
          </div>
          <Button size="sm" onClick={handleSettingsChange('instantRoll')}>
            {settings.instantRoll ? 'On' : 'Off'}
          </Button>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex-1 text-left">
            <label htmlFor="instant-roll" className="text-lg">
              Movement Speed
            </label>
            <p className="text-sm text-stone-500 dark:text-stone-400">
              How fast should our hero move to their destination?
            </p>
          </div>
          <Button size="sm" onClick={handleSpeedChange}>
            {settings.movementSpeed}x
          </Button>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex-1 text-left">
            <label htmlFor="instant-roll" className="text-lg">
              Move in Any Direction
            </label>
            <p className="text-sm text-stone-500 dark:text-stone-400">
              Removes directional constraints for odd/even rolling.
            </p>
          </div>
          <Button size="sm" onClick={handleSettingsChange('moveAnyDirection')}>
            {settings.moveAnyDirection ? 'On' : 'Off'}
          </Button>
        </div>
      </div>
    </WalledFrame>
  );
}
