import { useCallback } from 'react';
interface TextFormattingState {
  textFontWeight: number;
  textItalic: boolean;
  textUnderline: boolean;
  textStrikethrough: boolean;
  textAlign: 'left' | 'center' | 'right';
}
interface UseTextFormattingProps {
  state: TextFormattingState;
  updateState: (updates: Partial<TextFormattingState>) => void;
}
interface UseTextFormattingReturn {
  toggleBold: () => void;
  toggleItalic: () => void;
  toggleUnderline: () => void;
  toggleStrikethrough: () => void;
  setTextAlign: (align: 'left' | 'center' | 'right') => void;
  isBold: boolean;
  isItalic: boolean;
  isUnderline: boolean;
  isStrikethrough: boolean;
  textAlign: 'left' | 'center' | 'right';
}

/**
 * Hook for text formatting actions
 */
export function useTextFormatting({
  state,
  updateState
}: UseTextFormattingProps): UseTextFormattingReturn {
  const toggleBold = useCallback(() => {
    updateState({
      textFontWeight: state.textFontWeight >= 700 ? 400 : 700
    });
  }, [updateState, state.textFontWeight]);
  const toggleItalic = useCallback(() => {
    updateState({
      textItalic: !state.textItalic
    });
  }, [updateState, state.textItalic]);
  const toggleUnderline = useCallback(() => {
    updateState({
      textUnderline: !state.textUnderline
    });
  }, [updateState, state.textUnderline]);
  const toggleStrikethrough = useCallback(() => {
    updateState({
      textStrikethrough: !state.textStrikethrough
    });
  }, [updateState, state.textStrikethrough]);
  const setTextAlign = useCallback((align: 'left' | 'center' | 'right') => {
    updateState({
      textAlign: align
    });
  }, [updateState]);
  return {
    toggleBold,
    toggleItalic,
    toggleUnderline,
    toggleStrikethrough,
    setTextAlign,
    isBold: state.textFontWeight >= 700,
    isItalic: state.textItalic,
    isUnderline: state.textUnderline,
    isStrikethrough: state.textStrikethrough,
    textAlign: state.textAlign
  };
}