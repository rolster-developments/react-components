import { memo, ReactNode } from 'react';
import { renderClassStatus } from '../../../helpers/css';
import { RlsAvatar } from '../../atoms/Avatar/Avatar';
import { RlsSkeleton } from '../../atoms/Skeleton/Skeleton';
import { RlsComponent } from '../../definitions';

interface BallotProps extends RlsComponent {
  bordered?: boolean;
  img?: string;
  initials?: string;
  skeleton?: boolean;
  subtitle?: ReactNode;
}

function RlsBallotComponent({
  bordered,
  className,
  children,
  img,
  initials,
  skeleton,
  subtitle,
  rlsSize,
  rlsTheme
}: BallotProps) {
  const classNameBallot = renderClassStatus(
    'rls-ballot',
    { bordered, skeleton },
    className
  );

  return (
    <div className={classNameBallot} rls-size={rlsSize} rls-theme={rlsTheme}>
      {(img || initials) && (
        <RlsAvatar skeleton={skeleton} rlsSize={rlsSize}>
          {img && <img src={img} />}
          {initials && <span>{initials}</span>}
        </RlsAvatar>
      )}

      <div className="rls-ballot__component">
        <div className="rls-ballot__title">
          {skeleton ? <RlsSkeleton /> : children}
        </div>
        {subtitle && (
          <div className="rls-ballot__subtitle">
            {skeleton ? <RlsSkeleton /> : subtitle}
          </div>
        )}
      </div>
    </div>
  );
}

export const RlsBallot = memo(RlsBallotComponent);
