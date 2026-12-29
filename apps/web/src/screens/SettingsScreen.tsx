import type { WeightUnit } from '@gymmas/core';
import { useState } from 'react';
import { Card } from '../components/Card';
import { ScreenHeader } from '../components/ScreenHeader';
import { SegmentedControl } from '../components/SegmentedControl';
import { repositories } from '../db';
import { usePreferences } from '../db/hooks';
import { strings } from '../strings.es';
import { getTheme, setTheme, type Theme } from '../theme';

const appearanceOptions: { value: Theme; label: string }[] = [
  { value: 'auto', label: strings.settings.themes.auto },
  { value: 'light', label: strings.settings.themes.light },
  { value: 'dark', label: strings.settings.themes.dark },
];

const unitOptions: { value: WeightUnit; label: string }[] = [
  { value: 'kg', label: strings.settings.units.kg },
  { value: 'lb', label: strings.settings.units.lb },
];

export function SettingsScreen() {
  const [theme, setThemeChoice] = useState(getTheme);
  const preferences = usePreferences();

  return (
    <div className="flex flex-col gap-5">
      <ScreenHeader
        title={strings.nav.settings}
        back={{ to: '/', label: strings.settings.back }}
      />
      <div className="flex flex-col gap-3 lg:grid lg:grid-cols-2">
        <Card>
          <div className="flex flex-col gap-3">
            <h2 className="text-lg font-semibold">
              {strings.settings.appearance}
            </h2>
            <p className="text-sm text-muted">
              {strings.settings.appearanceDetail}
            </p>
            <SegmentedControl
              label={strings.settings.appearance}
              options={appearanceOptions}
              value={theme}
              onChange={(value) => {
                setTheme(value);
                setThemeChoice(value);
              }}
            />
          </div>
        </Card>
        {preferences === undefined ? null : (
          <>
            <Card>
              <div className="flex flex-col gap-3">
                <h2 className="text-lg font-semibold">
                  {strings.settings.bodyWeightUnit}
                </h2>
                <SegmentedControl
                  label={strings.settings.bodyWeightUnit}
                  options={unitOptions}
                  value={preferences.bodyWeightUnit}
                  onChange={(unit) => {
                    void repositories.preferences.update({
                      bodyWeightUnit: unit,
                    });
                  }}
                />
              </div>
            </Card>
            <Card>
              <div className="flex flex-col gap-3">
                <h2 className="text-lg font-semibold">
                  {strings.settings.exerciseUnit}
                </h2>
                <p className="text-sm text-muted">
                  {strings.settings.exerciseUnitDetail}
                </p>
                <SegmentedControl
                  label={strings.settings.exerciseUnit}
                  options={unitOptions}
                  value={preferences.exerciseUnit}
                  onChange={(unit) => {
                    void repositories.preferences.update({
                      exerciseUnit: unit,
                    });
                  }}
                />
              </div>
            </Card>
          </>
        )}
      </div>
    </div>
  );
}
