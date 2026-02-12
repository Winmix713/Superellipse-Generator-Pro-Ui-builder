import React, { useCallback, useEffect, useState, useRef } from 'react';
import {
  Apple,
  Wifi,
  BatteryMedium,
  Search,
  Bluetooth,
  Check } from
'lucide-react';
import { MenuBarActions } from '../../types';
interface MenuItem {
  label: string;
  shortcut?: string;
  action?: () => void;
  divider?: boolean;
  disabled?: boolean;
  checked?: boolean;
  sub?: MenuItem[];
}
interface MenuGroup {
  label: string;
  items: MenuItem[];
}
function MenuDropdown({
  items,
  onClose



}: {items: MenuItem[];onClose: () => void;}) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={ref}
      className="absolute top-full left-0 mt-0.5 w-56 bg-[#1e1e1e]/98 backdrop-blur-xl border border-white/10 rounded-lg shadow-2xl py-1 z-[200] animate-fade-in">

      {items.map((item, i) => {
        if (item.divider)
        return <div key={`d-${i}`} className="h-px bg-white/10 my-1 mx-2" />;
        if (item.sub) {
          return <SubMenu key={i} item={item} onClose={onClose} />;
        }
        return (
          <button
            key={i}
            onClick={() => {
              if (!item.disabled && item.action) {
                item.action();
                onClose();
              }
            }}
            disabled={item.disabled}
            className={`w-full flex items-center justify-between px-3 py-[5px] text-[13px] transition-colors ${item.disabled ? 'text-white/25 cursor-not-allowed' : 'text-white/80 hover:bg-white/10 hover:text-white'}`}>

            <div className="flex items-center gap-2">
              {item.checked !== undefined &&
              <span className="w-3.5">
                  {item.checked ?
                <Check className="w-3 h-3 text-white/70" /> :

                ''
                }
                </span>
              }
              <span>{item.label}</span>
            </div>
            {item.shortcut &&
            <span className="text-[11px] text-white/30 font-mono ml-4">
                {item.shortcut}
              </span>
            }
          </button>);

      })}
    </div>);

}
function SubMenu({ item, onClose }: {item: MenuItem;onClose: () => void;}) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}>

      <div className="w-full flex items-center justify-between px-3 py-[5px] text-[13px] text-white/80 hover:bg-white/10 hover:text-white cursor-default">
        <span>{item.label}</span>
        <span className="text-white/30 text-xs">›</span>
      </div>
      {open && item.sub &&
      <div className="absolute left-full top-0 ml-0.5 w-52 bg-[#1e1e1e]/98 backdrop-blur-xl border border-white/10 rounded-lg shadow-2xl py-1 z-[201]">
          {item.sub.map((sub, j) => {
          if (sub.divider)
          return (
            <div key={`sd-${j}`} className="h-px bg-white/10 my-1 mx-2" />);

          return (
            <button
              key={j}
              onClick={() => {
                if (!sub.disabled && sub.action) {
                  sub.action();
                  onClose();
                }
              }}
              disabled={sub.disabled}
              className={`w-full flex items-center justify-between px-3 py-[5px] text-[13px] ${sub.disabled ? 'text-white/25 cursor-not-allowed' : 'text-white/80 hover:bg-white/10 hover:text-white'}`}>

                <div className="flex items-center gap-2">
                  {sub.checked !== undefined &&
                <span className="w-3.5">
                      {sub.checked ?
                  <Check className="w-3 h-3 text-white/70" /> :

                  ''
                  }
                    </span>
                }
                  <span>{sub.label}</span>
                </div>
                {sub.shortcut &&
              <span className="text-[11px] text-white/30 font-mono ml-4">
                    {sub.shortcut}
                  </span>
              }
              </button>);

        })}
        </div>
      }
    </div>);

}
interface MenuBarProps {
  actions: MenuBarActions;
}
export function MenuBar({ actions }: MenuBarProps) {
  const [time, setTime] = useState(new Date());
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const menuBarRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (menuBarRef.current && !menuBarRef.current.contains(e.target as Node))
      setOpenMenu(null);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);
  const dateStr = time.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric'
  });
  const timeStr = time.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit'
  });
  const handleMenuClick = useCallback((label: string) => {
    setOpenMenu((prev) => prev === label ? null : label);
  }, []);
  const closeMenu = useCallback(() => setOpenMenu(null), []);
  const menus: MenuGroup[] = [
  {
    label: 'File',
    items: [
    {
      label: 'New Design',
      action: actions.onNewDesign
    },
    {
      divider: true
    },
    {
      label: 'Save local copy',
      action: actions.onSaveLocal
    },
    {
      label: 'Save to presets...',
      shortcut: '⌘⌥S',
      action: actions.onSavePreset
    },
    {
      divider: true
    },
    {
      label: 'Import JSON...',
      action: actions.onImportJSON
    },
    {
      label: 'Export JSON',
      action: actions.onExportJSON
    },
    {
      divider: true
    },
    {
      label: 'Share URL',
      action: actions.onShareURL
    },
    {
      divider: true
    },
    {
      label: 'Export SVG',
      shortcut: '⌘E',
      action: actions.onExportSVG
    },
    {
      label: 'Export PNG (1x)',
      action: () => actions.onExportPNG(1)
    },
    {
      label: 'Export PNG (2x)',
      shortcut: '⌘⇧E',
      action: () => actions.onExportPNG(2)
    },
    {
      label: 'Export PNG (4x)',
      action: () => actions.onExportPNG(4)
    },
    {
      divider: true
    },
    {
      label: 'Copy CSS',
      shortcut: '⌘⇧C',
      action: actions.onCopyCSS
    },
    {
      label: 'Copy SVG',
      action: actions.onCopySVG
    }]

  },
  {
    label: 'Edit',
    items: [
    {
      label: 'Undo',
      shortcut: '⌘Z',
      action: actions.onUndo,
      disabled: !actions.canUndo
    },
    {
      label: 'Redo',
      shortcut: '⌘⇧Z',
      action: actions.onRedo,
      disabled: !actions.canRedo
    },
    {
      divider: true
    },
    {
      label: 'Copy as',
      sub: [
      {
        label: 'Copy SVG',
        action: actions.onCopySVG
      },
      {
        label: 'Copy CSS',
        shortcut: '⌘⇧C',
        action: actions.onCopyCSS
      }]

    },
    {
      label: 'Duplicate',
      shortcut: '⌘D',
      action: actions.onDuplicate
    },
    {
      label: 'Delete (Reset Position)',
      shortcut: 'Del',
      action: actions.onDelete
    },
    {
      divider: true
    },
    {
      label: 'Set default properties',
      action: actions.onResetDefaults
    },
    {
      label: 'Copy properties',
      shortcut: '⌘⌥C',
      action: actions.onCopyProperties
    },
    {
      label: 'Paste properties',
      shortcut: '⌘⌥V',
      action: actions.onPasteProperties
    }]

  },
  {
    label: 'View',
    items: [
    {
      label: 'Show/Hide UI',
      shortcut: '⌘\\',
      action: actions.onToggleAllUI
    },
    {
      divider: true
    },
    {
      label: 'Panels',
      sub: [
      {
        label: 'Layers Panel',
        checked: actions.leftPanelOpen,
        action: actions.onToggleLeftPanel
      },
      {
        label: 'Controls Panel',
        checked: actions.rightPanelOpen,
        action: actions.onToggleRightPanel
      },
      {
        label: 'Code Preview',
        checked: actions.codePreviewOpen,
        action: actions.onToggleCodePreview
      }]

    },
    {
      divider: true
    },
    {
      label: 'Keyboard Shortcuts',
      shortcut: '?',
      action: actions.onShowShortcuts
    },
    {
      divider: true
    },
    {
      label: 'Switch to Design',
      shortcut: '1',
      action: () => actions.onSwitchTab('DESIGN')
    },
    {
      label: 'Switch to Glow',
      shortcut: '2',
      action: () => actions.onSwitchTab('GLOW')
    },
    {
      label: 'Switch to FX',
      shortcut: '3',
      action: () => actions.onSwitchTab('FX')
    },
    {
      label: 'Switch to Text',
      shortcut: '4',
      action: () => actions.onSwitchTab('TEXT')
    }]

  },
  {
    label: 'Object',
    items: [
    {
      label: 'Flip horizontal',
      shortcut: '⇧H',
      action: actions.onFlipH
    },
    {
      label: 'Flip vertical',
      shortcut: '⇧V',
      action: actions.onFlipV
    },
    {
      divider: true
    },
    {
      label: 'Rotate 180°',
      action: actions.onRotate180
    },
    {
      label: 'Rotate 90° right',
      action: actions.onRotate90CW
    },
    {
      label: 'Rotate 90° left',
      action: actions.onRotate90CCW
    },
    {
      divider: true
    },
    {
      label: 'Bring to front',
      shortcut: ']',
      action: actions.onBringToFront
    },
    {
      label: 'Send to back',
      shortcut: '[',
      action: actions.onSendToBack
    },
    {
      divider: true
    },
    {
      label: 'Show/Hide selection',
      shortcut: '⌘⇧H',
      action: actions.onToggleVisibility
    },
    {
      label: 'Lock/Unlock selection',
      shortcut: '⌘⇧L',
      action: actions.onToggleLock
    }]

  },
  {
    label: 'Text',
    items: [
    {
      label: 'Bold',
      shortcut: '⌘B',
      action: actions.onToggleBold,
      checked: actions.textIsBold
    },
    {
      label: 'Italic',
      shortcut: '⌘I',
      action: actions.onToggleItalic,
      checked: actions.textIsItalic
    },
    {
      label: 'Underline',
      shortcut: '⌘U',
      action: actions.onToggleUnderline,
      checked: actions.textIsUnderline
    },
    {
      label: 'Strikethrough',
      shortcut: '⌘⇧X',
      action: actions.onToggleStrikethrough,
      checked: actions.textIsStrikethrough
    },
    {
      divider: true
    },
    {
      label: 'Alignment',
      sub: [
      {
        label: 'Align Left',
        shortcut: '⌘⇧L',
        action: () => actions.onSetTextAlign('left'),
        checked: actions.textAlign === 'left'
      },
      {
        label: 'Align Center',
        shortcut: '⌘⇧E',
        action: () => actions.onSetTextAlign('center'),
        checked: actions.textAlign === 'center'
      },
      {
        label: 'Align Right',
        shortcut: '⌘⇧R',
        action: () => actions.onSetTextAlign('right'),
        checked: actions.textAlign === 'right'
      }]

    }]

  }];

  return (
    <nav
      ref={menuBarRef}
      className="h-7 w-full bg-black/30 backdrop-blur-xl flex items-center justify-between px-4 text-white/90 text-[13px] font-normal z-[100] fixed top-0 left-0 border-b border-white/5 select-none">

      <div className="flex items-center gap-0">
        <div className="px-2 py-0.5">
          <Apple className="w-3.5 h-3.5 text-white/80 hover:text-white cursor-default" />
        </div>
        <span className="font-semibold tracking-tight cursor-default px-2 py-0.5 text-[13px] text-white/90">
          Superellipse
        </span>
        <div className="hidden sm:flex items-center">
          {menus.map((menu) =>
          <div key={menu.label} className="relative">
              <button
              onClick={() => handleMenuClick(menu.label)}
              onMouseEnter={() => {
                if (openMenu) setOpenMenu(menu.label);
              }}
              className={`px-2.5 py-0.5 rounded-[4px] text-[13px] transition-colors ${openMenu === menu.label ? 'bg-white/15 text-white' : 'text-white/70 hover:text-white'}`}>

                {menu.label}
              </button>
              {openMenu === menu.label &&
            <MenuDropdown items={menu.items} onClose={closeMenu} />
            }
            </div>
          )}
        </div>
      </div>
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2.5 opacity-70">
          <Bluetooth className="w-3 h-3" />
          <Wifi className="w-3.5 h-3.5" />
          <BatteryMedium className="w-4 h-4" />
          <Search className="w-3 h-3" />
        </div>
        <div className="flex items-center gap-1.5 cursor-default tracking-wide text-[12px] text-white/70">
          <span>{dateStr}</span>
          <span>{timeStr}</span>
        </div>
      </div>
    </nav>);

}