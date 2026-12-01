import {
  ChangeEvent,
  FocusEvent,
  KeyboardEvent,
  memo,
  useCallback,
  useEffect,
  useRef,
  useState
} from 'react';
import { renderClassStatus } from '../../../helpers/css';
import { RlsComponent } from '../../definitions';
import { InputProps } from '../../types';

type InputPasswordType = 'password' | 'text';

interface InputPasswordProps extends InputProps<string>, RlsComponent {
  type?: InputPasswordType;
}

function RlsInputPasswordComponent({
  disabled,
  formControl,
  identifier,
  rlsSize,
  onBlur,
  onEnter,
  onFocus,
  onKeyDown,
  onKeyUp,
  onValue,
  placeholder,
  readOnly,
  type,
  value: valueProp
}: InputPasswordProps) {
  const [valueInput, setValueInput] = useState(
    () => formControl?.value ?? valueProp ?? ''
  );

  const [focused, setFocused] = useState(false);

  const valueSent = useRef<unknown>(formControl?.value);

  useEffect(() => {
    if (formControl && !Object.is(formControl.value, valueSent.current)) {
      const valueControl = formControl.value ?? '';

      valueSent.current = formControl.value;

      if (valueInput !== valueControl) {
        setValueInput(valueControl);
      }
    }
  }, [formControl?.value]);

  const onChangePassword = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      const value = event.target.value;

      valueSent.current = value;

      setValueInput(value);
      onValue?.(value);
      formControl?.setValue(value);
    },
    [formControl, onValue]
  );

  const onKeyDownPassword = useCallback(
    (event: KeyboardEvent<HTMLInputElement>) => {
      onKeyDown?.(event);

      if (event.key === 'Enter') {
        onEnter?.(event);
      }
    },
    [onKeyDown, onEnter]
  );

  const onKeyUpPassword = useCallback(
    (event: KeyboardEvent<HTMLInputElement>) => {
      onKeyUp?.(event);
    },
    [onKeyUp]
  );

  const onFocusPassword = useCallback(
    (event: FocusEvent<HTMLInputElement>) => {
      formControl?.focus();
      setFocused(() => true);
      onFocus?.(event);
    },
    [formControl, onFocus]
  );

  const onBlurPassword = useCallback(
    (event: FocusEvent<HTMLInputElement>) => {
      formControl?.blur();
      setFocused(() => false);
      onBlur?.(event);
    },
    [formControl, onBlur]
  );

  const disabledInput = formControl?.disabled || disabled;

  const className = renderClassStatus('rls-input-password', {
    disabled: disabledInput,
    focused: formControl?.focused ?? focused
  });

  return (
    <div id={identifier} className={className} rls-size={rlsSize}>
      <input
        ref={formControl?.elementRef}
        className="rls-input-password__component"
        autoComplete="off"
        type={type ?? 'password'}
        placeholder={placeholder}
        disabled={disabledInput}
        readOnly={readOnly}
        value={valueInput}
        onFocus={onFocusPassword}
        onBlur={onBlurPassword}
        onChange={onChangePassword}
        onKeyDown={onKeyDownPassword}
        onKeyUp={onKeyUpPassword}
      />
    </div>
  );
}

export const RlsInputPassword = memo(RlsInputPasswordComponent);
