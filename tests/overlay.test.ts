import { mount, type VueWrapper } from '@vue/test-utils';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { ULoadingOverlay, showLoadingOverlay } from '../src';

let wrapper: VueWrapper | null = null;

afterEach(() => {
  wrapper?.unmount();
  wrapper = null;
  document.body.style.overflow = '';
  document.body.innerHTML = '';
});

describe('ULoadingOverlay', () => {
  it('显示遮罩、文案与点状指示', async () => {
    wrapper = mount(ULoadingOverlay, {
      props: { open: true, text: '加载中', spinnerType: 'point' },
      attachTo: document.body,
    });
    await vi.waitFor(() => {
      expect(document.body.style.overflow).toBe('hidden');
    });
    const overlay = document.querySelector('.u-loading-overlay');
    expect(overlay?.getAttribute('role')).toBe('status');
    expect(overlay?.getAttribute('aria-busy')).toBe('true');
    expect(document.querySelector('.u-loading-overlay__text')?.textContent).toBe('加载中');
    expect(document.querySelector('.u-spinner--point')).not.toBeNull();
  });

  it('延迟显示期间关闭时直接发出 closed', async () => {
    wrapper = mount(ULoadingOverlay, {
      props: { open: true, delay: 100 },
      attachTo: document.body,
    });
    expect(document.querySelector('.u-loading-overlay')).toBeNull();
    await wrapper.setProps({ open: false });
    expect(document.querySelector('.u-loading-overlay')).toBeNull();
    expect(wrapper.emitted('closed')).toHaveLength(1);
  });

  it('暴露根元素', async () => {
    const local = mount(ULoadingOverlay, { props: { open: true, inline: true } });
    await vi.waitFor(() => expect(local.find('.u-loading-overlay').exists()).toBe(true));
    const exposed = local.vm as unknown as { root: HTMLElement | null };
    expect(exposed.root).toBe(local.find('.u-loading-overlay').element);
    local.unmount();
  });

  it('延迟显示避免闪烁', async () => {
    wrapper = mount(ULoadingOverlay, {
      props: { open: true, delay: 40 },
      attachTo: document.body,
    });
    expect(document.querySelector('.u-loading-overlay')).toBeNull();
    await vi.waitFor(() => {
      expect(document.querySelector('.u-loading-overlay')).not.toBeNull();
    });
  });

  it('无文案时使用可访问名称', () => {
    wrapper = mount(ULoadingOverlay, {
      props: { open: true, label: '正在加载' },
      attachTo: document.body,
    });
    expect(document.querySelector('.u-loading-overlay')?.getAttribute('aria-label')).toBe(
      '正在加载',
    );
  });

  it('满足最短展示时长后才离场', async () => {
    wrapper = mount(ULoadingOverlay, {
      props: { open: true, minDuration: 60 },
      attachTo: document.body,
    });
    await wrapper.setProps({ open: false });
    expect(document.querySelector('.u-loading-overlay')).not.toBeNull();
    await vi.waitFor(() => {
      expect(document.querySelector('.u-loading-overlay')).toBeNull();
    });
    expect(wrapper.emitted('closed')).toHaveLength(1);
  });

  it('关闭后释放滚动锁', async () => {
    wrapper = mount(ULoadingOverlay, {
      props: { open: true },
      attachTo: document.body,
    });
    await vi.waitFor(() => {
      expect(document.body.style.overflow).toBe('hidden');
    });
    await wrapper.setProps({ open: false });
    await vi.waitFor(() => {
      expect(document.body.style.overflow).toBe('');
    });
  });
});

describe('命令式加载', () => {
  it('打开并销毁后卸载', async () => {
    const handle = showLoadingOverlay({ text: '命令式' });
    await vi.waitFor(() => {
      expect(document.querySelector('.u-loading-overlay__text')?.textContent).toBe('命令式');
    });
    expect(handle.root).not.toBeNull();
    handle.destroy();
    await vi.waitFor(() => {
      expect(document.querySelector('.u-loading-overlay')).toBeNull();
    });
  });
});

describe('ULoadingOverlay subComponents API', () => {
  it('配置内部 spinner 并暴露实例', async () => {
    const wrapper = mount(ULoadingOverlay, {
      props: {
        open: true,
        inline: true,
        subComponents: { spinner: { props: { color: 'var(--uilo-color-state-danger)' } } },
      },
    });
    await vi.waitFor(() => expect(wrapper.find('.u-spinner').exists()).toBe(true));
    const spinner = wrapper.find('.u-spinner').element as HTMLElement;
    expect(spinner.style.borderTopColor).toBe('var(--uilo-color-state-danger)');
    const exposed = wrapper.vm as unknown as { subComponents: { spinner: unknown | null } };
    expect(exposed.subComponents.spinner).toBeTruthy();
  });
});
