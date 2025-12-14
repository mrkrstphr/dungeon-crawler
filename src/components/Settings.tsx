import { useState } from 'react';
import { IoMdArrowBack } from 'react-icons/io';
import { useClearAchievementsAction } from '../hooks/actions/useClearAchievementsAction';
import { useUpdateSettingsAction } from '../hooks/actions/useUpdateSettingsAction';
import { useSettings } from '../hooks/useSettings';
import type { Settings } from '../types';
import { Button } from './Button';
import { ConfirmDialog } from './ConfirmDialog';
import { WalledFrame } from './WalledFrame';

type ToggleSettingProps = {
  name: string;
  description: string;
  label: string;
  onToggle: () => void;
};

const ToggleSetting = ({
  name,
  description,
  label,
  onToggle,
}: ToggleSettingProps) => {
  return (
    <div className="flex items-start gap-4">
      <div className="flex-1 text-left">
        <label htmlFor="instant-roll" className="text-lg">
          {name}
        </label>
        <p className="text-sm text-stone-500 dark:text-stone-400">
          {description}
        </p>
      </div>
      <Button size="sm" onClick={onToggle}>
        {label}
      </Button>
    </div>
  );
};

export function Settings({ onClose }: { onClose?: () => void }) {
  const settings = useSettings();
  const updateSettings = useUpdateSettingsAction();
  const [confirmClearOpen, setConfirmClearOpen] = useState(false);
  const clearAchievements = useClearAchievementsAction();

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

  const toggleConfirmClearAchievements = () =>
    setConfirmClearOpen((curr) => !curr);
  const handleConfirmClearAchievements = () => {
    clearAchievements();
    setConfirmClearOpen(false);
  };

  return (
    <WalledFrame className="p-4">
      <ConfirmDialog
        open={confirmClearOpen}
        onCancel={toggleConfirmClearAchievements}
        onConfirm={handleConfirmClearAchievements}
        title="Clear earned achievements?"
        message="This will restart all progress and allow you to earn them all over again."
      />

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
        <ToggleSetting
          name="Instant Roll"
          description="Skips rolling animation for faster rolls."
          label={settings.instantRoll ? 'On' : 'Off'}
          onToggle={handleSettingsChange('instantRoll')}
        />

        <ToggleSetting
          name="Movement Speed"
          description="How fast should our hero move to their destination?"
          label={`${settings.movementSpeed}x`}
          onToggle={handleSpeedChange}
        />

        <ToggleSetting
          name="Move in Any Direction"
          description="Removes directional constraints for odd/even rolling."
          label={settings.moveAnyDirection ? 'On' : 'Off'}
          onToggle={handleSettingsChange('moveAnyDirection')}
        />

        <div className="flex gap-4 justify-center mt-4">
          <Button type="button" onClick={toggleConfirmClearAchievements}>
            Clear Achievements
          </Button>
        </div>
      </div>
    </WalledFrame>
  );
}
