import plugin from 'tailwindcss/plugin';

const antdTailwindPlugin = plugin(() => {}, {
  theme: {
    extend: {
      colors: {
        //
        // ==== BRAND COLORS ====
        //
        primary: 'var(--ant-color-primary)',
        'primary-hover': 'var(--ant-color-primary-hover)',
        'primary-active': 'var(--ant-color-primary-active)',
        'primary-bg': 'var(--ant-color-primary-bg)',
        'primary-bg-hover': 'var(--ant-color-primary-bg-hover)',
        'primary-border': 'var(--ant-color-primary-border)',
        'primary-border-hover': 'var(--ant-color-primary-border-hover)',
        'primary-foreground': 'var(--ant-color-primary-text)',
        'primary-foreground-hover': 'var(--ant-color-primary-text-hover)',

        //
        // ==== SUCCESS ====
        //
        success: 'var(--ant-color-success)',
        'success-hover': 'var(--ant-color-success-hover)',
        'success-active': 'var(--ant-color-success-active)',
        'success-bg': 'var(--ant-color-success-bg)',
        'success-bg-hover': 'var(--ant-color-success-bg-hover)',
        'success-border': 'var(--ant-color-success-border)',
        'success-border-hover': 'var(--ant-color-success-border-hover)',
        'success-foreground': 'var(--ant-color-success-text)',
        'success-foreground-hover': 'var(--ant-color-success-text-hover)',

        //
        // ==== WARNING ====
        //
        warning: 'var(--ant-color-warning)',
        'warning-hover': 'var(--ant-color-warning-hover)',
        'warning-active': 'var(--ant-color-warning-active)',
        'warning-bg': 'var(--ant-color-warning-bg)',
        'warning-bg-hover': 'var(--ant-color-warning-bg-hover)',
        'warning-border': 'var(--ant-color-warning-border)',
        'warning-border-hover': 'var(--ant-color-warning-border-hover)',
        'warning-foreground': 'var(--ant-color-warning-text)',
        'warning-foreground-hover': 'var(--ant-color-warning-text-hover)',

        //
        // ==== ERROR ====
        //
        error: 'var(--ant-color-error)',
        'error-hover': 'var(--ant-color-error-hover)',
        'error-active': 'var(--ant-color-error-active)',
        'error-bg': 'var(--ant-color-error-bg)',
        'error-bg-hover': 'var(--ant-color-error-bg-hover)',
        'error-border': 'var(--ant-color-error-border)',
        'error-border-hover': 'var(--ant-color-error-border-hover)',
        'error-foreground': 'var(--ant-color-error-text)',
        'error-foreground-hover': 'var(--ant-color-error-text-hover)',

        //
        // ==== INFO ====
        //
        info: 'var(--ant-color-info)',
        'info-hover': 'var(--ant-color-info-hover)',
        'info-active': 'var(--ant-color-info-active)',
        'info-bg': 'var(--ant-color-info-bg)',
        'info-bg-hover': 'var(--ant-color-info-bg-hover)',
        'info-border': 'var(--ant-color-info-border)',
        'info-border-hover': 'var(--ant-color-info-border-hover)',
        'info-foreground': 'var(--ant-color-info-text)',
        'info-foreground-hover': 'var(--ant-color-info-text-hover)',

        //
        // ==== TEXT COLORS ====
        //
        foreground: 'var(--ant-color-text)',
        muted: 'var(--ant-color-text-secondary)',
        'foreground-tertiary': 'var(--ant-color-text-tertiary)',
        'foreground-quaternary': 'var(--ant-color-text-quaternary)',
        'foreground-disabled': 'var(--ant-color-text-disabled)',
        'foreground-placeholder': 'var(--ant-color-text-placeholder)',
        'foreground-heading': 'var(--ant-color-text-heading)',
        'foreground-link': 'var(--ant-color-link)',
        'foreground-link-hover': 'var(--ant-color-link-hover)',
        'foreground-link-active': 'var(--ant-color-link-active)',

        //
        // ==== BACKGROUND ====
        //
        background: 'var(--ant-color-bg-container)',
        'bg-elevated': 'var(--ant-color-bg-elevated)',
        layout: 'var(--ant-color-bg-layout)',
        'bg-spotlight': 'var(--ant-color-bg-spotlight)',
        'bg-mask': 'var(--ant-color-mask-bg)',
        'bg-container-disabled': 'var(--ant-color-bg-container-disabled)',
        'bg-container-hover': 'var(--ant-color-bg-container-hover)',
        'bg-container-active': 'var(--ant-color-bg-container-active)',

        //
        // ==== BORDER ====
        //
        divider: 'var(--ant-color-border)',
        'divider-secondary': 'var(--ant-color-border-secondary)',
        'divider-hover': 'var(--ant-color-border-hover)',
        split: 'var(--ant-color-split)',

        //
        // ==== FILL (subtle surfaces like inputs, chips, tags) ====
        //
        'fill-secondary': 'var(--ant-color-fill-secondary)',
        'fill-tertiary': 'var(--ant-color-fill-tertiary)',
        'fill-quaternary': 'var(--ant-color-fill-quaternary)',
        'fill-disabled': 'var(--ant-color-fill-disabled)',

        //
        // ==== CONTROL (AntD UI components) ====
        //
        control: 'var(--ant-control-item-bg)',
        'control-hover': 'var(--ant-control-item-bg-hover)',
        'control-active': 'var(--ant-control-item-bg-active)',
        'control-outline': 'var(--ant-control-outline)',
      },
      fontFamily: {
        sans: 'var(--ant-font-family)',
        mono: 'var(--ant-font-family-code)',
      },

      //
      // ==== TRANSITIONS ====
      //
      transitionTimingFunction: {
        'motion-out-circ': 'var(--ant-motion-ease-out-circ)',
        'motion-in-out-circ': 'var(--ant-motion-ease-in-out-circ)',
        'motion-out': 'var(--ant-motion-ease-out)',
        'motion-in-out': 'var(--ant-motion-ease-in-out)',
        'motion-out-back': 'var(--ant-motion-ease-out-back)',
        'motion-in-back': 'var(--ant-motion-ease-in-back)',
        'motion-in-quint': 'var(--ant-motion-ease-in-quint)',
        'motion-out-quint': 'var(--ant-motion-ease-out-quint)',
      },
    },
  },
});

export default antdTailwindPlugin;
