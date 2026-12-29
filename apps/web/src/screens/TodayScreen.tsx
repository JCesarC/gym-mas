import { Link } from 'react-router';
import { Icon } from '../components/Icon';
import { ScreenHeader } from '../components/ScreenHeader';
import { strings } from '../strings.es';

export function TodayScreen() {
  return (
    <ScreenHeader
      title={strings.nav.today}
      action={
        <Link
          to="/settings"
          aria-label={strings.nav.settings}
          className="flex size-12 items-center justify-center rounded-full bg-soft"
        >
          <Icon name="settings" />
        </Link>
      }
    />
  );
}
