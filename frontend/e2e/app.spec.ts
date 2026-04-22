import { test, expect } from '@playwright/test';

test.describe('Stock King E2E Tests - 完整测试', () => {

  // ===== Dashboard 页面 =====
  test('1. Dashboard页面 - 页面加载', async ({ page }) => {
    await page.goto('/dashboard');
    await page.waitForTimeout(3000);

    // 检查页面标题
    await expect(page.getByText('资产概览')).toBeVisible({ timeout: 10000 });
    console.log('✅ Dashboard页面加载正常');
  });

  test('2. Dashboard页面 - 导出报告按钮', async ({ page }) => {
    await page.goto('/dashboard');
    await page.waitForTimeout(3000);

    const button = page.getByRole('button', { name: '导出报告' });
    await expect(button).toBeVisible({ timeout: 10000 });
    console.log('✅ Dashboard - 导出报告按钮可见');
  });

  // ===== Positions 页面 =====
  test('3. Positions页面 - 页面加载', async ({ page }) => {
    page.on('console', msg => {
      if (msg.type() === 'error') {
        console.log('Console Error:', msg.text());
      }
    });

    await page.goto('/positions');
    await page.waitForTimeout(5000);

    // 打印页面内容
    const content = await page.content();
    console.log('Positions page length:', content.length);

    // 检查页面标题 - 使用heading角色避免匹配导航
    await expect(page.getByRole('heading', { name: '持仓分析' })).toBeVisible({ timeout: 10000 });
    console.log('✅ Positions页面加载正常');
  });

  test('4. Positions页面 - 手动调仓按钮', async ({ page }) => {
    await page.goto('/positions');
    await page.waitForTimeout(5000);

    const button = page.locator('button').filter({ hasText: '手动调仓' });
    await expect(button).toBeVisible({ timeout: 10000 });
    console.log('✅ Positions - 手动调仓按钮可见');
  });

  test('5. Positions页面 - 资产分布区域', async ({ page }) => {
    await page.goto('/positions');
    await page.waitForTimeout(5000);

    await expect(page.getByText('资产分布')).toBeVisible({ timeout: 10000 });
    console.log('✅ Positions - 资产分布区域可见');
  });

  test('6. Positions页面 - 核心指标区域', async ({ page }) => {
    await page.goto('/positions');
    await page.waitForTimeout(5000);

    await expect(page.getByText('核心指标')).toBeVisible({ timeout: 10000 });
    console.log('✅ Positions - 核心指标区域可见');
  });

  test('7. Positions页面 - 持仓明细表', async ({ page }) => {
    await page.goto('/positions');
    await page.waitForTimeout(5000);

    await expect(page.getByText('当前持仓明细')).toBeVisible({ timeout: 10000 });
    console.log('✅ Positions - 持仓明细表可见');
  });

  // ===== History 页面 =====
  test('8. History页面 - 页面加载', async ({ page }) => {
    await page.goto('/history');
    await page.waitForTimeout(3000);

    await expect(page.getByText('历史交易分析')).toBeVisible({ timeout: 10000 });
    console.log('✅ History页面加载正常');
  });

  test('9. History页面 - 筛选按钮', async ({ page }) => {
    await page.goto('/history');
    await page.waitForTimeout(3000);

    await expect(page.getByRole('button', { name: '筛选' })).toBeVisible({ timeout: 10000 });
    console.log('✅ History - 筛选按钮可见');
  });

  test('10. History页面 - 本月按钮', async ({ page }) => {
    await page.goto('/history');
    await page.waitForTimeout(3000);

    await expect(page.getByRole('button', { name: '本月' })).toBeVisible({ timeout: 10000 });
    console.log('✅ History - 本月按钮可见');
  });

  // ===== Rules 页面 =====
  test('11. Rules页面 - 页面加载', async ({ page }) => {
    await page.goto('/rules');
    await page.waitForTimeout(3000);

    await expect(page.getByText('个人交易军规')).toBeVisible({ timeout: 10000 });
    console.log('✅ Rules页面加载正常');
  });

  test('12. Rules页面 - 新增军规按钮', async ({ page }) => {
    await page.goto('/rules');
    await page.waitForTimeout(3000);

    await expect(page.getByRole('button', { name: '新增军规' })).toBeVisible({ timeout: 10000 });
    console.log('✅ Rules - 新增军规按钮可见');
  });

  test('13. Rules页面 - 新增军规弹窗', async ({ page }) => {
    await page.goto('/rules');
    await page.waitForTimeout(3000);

    await page.getByRole('button', { name: '新增军规' }).click();
    await page.waitForTimeout(500);

    await expect(page.getByText('规则标题')).toBeVisible({ timeout: 10000 });
    console.log('✅ Rules - 新增军规弹窗可打开');
  });

  test('14. Rules页面 - 取消按钮关闭弹窗', async ({ page }) => {
    await page.goto('/rules');
    await page.waitForTimeout(3000);

    await page.getByRole('button', { name: '新增军规' }).click();
    await page.waitForTimeout(500);

    await page.getByRole('button', { name: '取消' }).click();
    await page.waitForTimeout(500);

    // 弹窗标题应该消失
    const dialogTitle = page.getByText('新增军规').nth(1);
    await expect(dialogTitle).not.toBeVisible({ timeout: 5000 });
    console.log('✅ Rules - 取消按钮可关闭弹窗');
  });

  // ===== Backtest 页面 =====
  test('15. Backtest页面 - 页面加载', async ({ page }) => {
    await page.goto('/backtest');
    await page.waitForTimeout(3000);

    await expect(page.getByText('量化策略回测')).toBeVisible({ timeout: 10000 });
    console.log('✅ Backtest页面加载正常');
  });

  test('16. Backtest页面 - 策略配置区域', async ({ page }) => {
    await page.goto('/backtest');
    await page.waitForTimeout(3000);

    await expect(page.getByText('策略配置')).toBeVisible({ timeout: 10000 });
    console.log('✅ Backtest - 策略配置区域可见');
  });

  test('17. Backtest页面 - 运行回测按钮', async ({ page }) => {
    await page.goto('/backtest');
    await page.waitForTimeout(3000);

    await expect(page.getByRole('button', { name: '运行回测' })).toBeVisible({ timeout: 10000 });
    console.log('✅ Backtest - 运行回测按钮可见');
  });

  test('18. Backtest页面 - 伪代码区域', async ({ page }) => {
    await page.goto('/backtest');
    await page.waitForTimeout(3000);

    await expect(page.getByText('策略伪代码')).toBeVisible({ timeout: 10000 });
    console.log('✅ Backtest - 伪代码区域可见');
  });

  test('19. Backtest页面 - 运行回测功能', async ({ page }) => {
    await page.goto('/backtest');
    await page.waitForTimeout(3000);

    await page.getByRole('button', { name: '运行回测' }).click();
    await page.waitForTimeout(500);

    await expect(page.getByText('正在执行回测引擎')).toBeVisible({ timeout: 10000 });
    console.log('✅ Backtest - 运行回测功能正常');
  });

  // ===== 导航测试 =====
  test('20. 页面导航 - Dashboard', async ({ page }) => {
    await page.goto('/');
    await page.waitForTimeout(3000);

    await expect(page).toHaveURL(/\/dashboard/);
    console.log('✅ 导航 - 默认跳转到Dashboard');
  });

  test('21. 页面导航 - 持仓分析', async ({ page }) => {
    await page.goto('/');
    await page.waitForTimeout(3000);

    await page.getByRole('link', { name: /持仓分析/ }).click();
    await page.waitForTimeout(2000);

    await expect(page).toHaveURL(/\/positions/);
    console.log('✅ 导航 - 持仓分析页面正常');
  });

  test('22. 页面导航 - 历史交易', async ({ page }) => {
    await page.goto('/');
    await page.waitForTimeout(3000);

    await page.getByRole('link', { name: /历史交易/ }).click();
    await page.waitForTimeout(2000);

    await expect(page).toHaveURL(/\/history/);
    console.log('✅ 导航 - 历史交易页面正常');
  });

  test('23. 页面导航 - 交易军规', async ({ page }) => {
    await page.goto('/');
    await page.waitForTimeout(3000);

    await page.getByRole('link', { name: /交易军规/ }).click();
    await page.waitForTimeout(2000);

    await expect(page).toHaveURL(/\/rules/);
    console.log('✅ 导航 - 交易军规页面正常');
  });

  test('24. 页面导航 - 策略回测', async ({ page }) => {
    await page.goto('/');
    await page.waitForTimeout(3000);

    await page.getByRole('link', { name: /策略回测/ }).click();
    await page.waitForTimeout(2000);

    await expect(page).toHaveURL(/\/backtest/);
    console.log('✅ 导航 - 策略回测页面正常');
  });
});
