import styles from './FormInput.module.scss';

interface FormInputProps {
    id: string;
    label: string;
    type: 'email' | 'password' | 'text';
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    required?: boolean;
}

export const FormInput = ({
    id,
    label,
    type,
    value,
    onChange,
    placeholder,
    required = false,
}: FormInputProps) => {
    return (
        <div className={styles['form-input']}>
            <label htmlFor={id} className={styles['form-input__label']}>
                {label}
            </label>
            <input
                id={id}
                type={type}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                required={required}
                className={styles['form-input__field']}
            />
        </div>
    );
};
