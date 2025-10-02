<template>
  <div class="app-container">
    <!-- 搜索工作栏 -->
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="挂单用户ID" prop="userId">
        <el-input v-model="queryParams.userId" placeholder="请输入挂单用户ID" clearable @keyup.enter.native="handleQuery"/>
      </el-form-item>
      <el-form-item label="挂单类型" prop="type">
        <el-select v-model="queryParams.type" placeholder="请选择挂单类型" clearable size="small">
          <el-option v-for="dict in this.getDictDatas(DICT_TYPE.C2C_ORDER_TYPE)" :key="parseInt(dict.value)" :label="dict.label"
                     :value="parseInt(dict.value)"/>
        </el-select>
      </el-form-item>
      <el-form-item label="挂单总额（USDT数量）" prop="totalAmount">
        <el-input v-model="queryParams.totalAmount" placeholder="请输入挂单总额（USDT数量）" clearable @keyup.enter.native="handleQuery"/>
      </el-form-item>
      <el-form-item label="剩余可成交额（USDT数量）" prop="remainingAmount">
        <el-input v-model="queryParams.remainingAmount" placeholder="请输入剩余可成交额（USDT数量）" clearable @keyup.enter.native="handleQuery"/>
      </el-form-item>
      <el-form-item label="单价（CNY/USDT）" prop="price">
        <el-input v-model="queryParams.price" placeholder="请输入单价（CNY/USDT）" clearable @keyup.enter.native="handleQuery"/>
      </el-form-item>
      <el-form-item label="订单状态" prop="status">
        <el-select v-model="queryParams.status" placeholder="请选择订单状态" clearable size="small">
          <el-option v-for="dict in this.getDictDatas(DICT_TYPE.C2C_ORDER_STATUS)" :key="parseInt(dict.value)" :label="dict.label"
                     :value="parseInt(dict.value)"/>
        </el-select>
                
      </el-form-item>
      <el-form-item label="创建时间" prop="createTime">
        <el-date-picker v-model="queryParams.createTime" style="width: 240px" value-format="yyyy-MM-dd HH:mm:ss" type="daterange"
                        range-separator="-" start-placeholder="开始日期" end-placeholder="结束日期" :default-time="['00:00:00', '23:59:59']" />
      </el-form-item>
      <el-form-item label="订单过期时间（超过此时间未成交则自动取消）" prop="expireTime">
        <el-date-picker v-model="queryParams.expireTime" style="width: 240px" value-format="yyyy-MM-dd HH:mm:ss" type="daterange"
                        range-separator="-" start-placeholder="开始日期" end-placeholder="结束日期" :default-time="['00:00:00', '23:59:59']" />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="el-icon-search" @click="handleQuery">搜索</el-button>
        <el-button icon="el-icon-refresh" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>

    <!-- 操作工具栏 -->
    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button type="primary" plain icon="el-icon-plus" size="mini" @click="openForm(undefined)"
                   v-hasPermi="['c2c:order:create']">新增</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="warning" plain icon="el-icon-download" size="mini" @click="handleExport" :loading="exportLoading"
                   v-hasPermi="['c2c:order:export']">导出</el-button>
      </el-col>
          <el-col :span="1.5">
        <el-button
            type="danger"
            plain
            icon="el-icon-delete"
            size="mini"
            :disabled="isEmpty(checkedIds)"
            @click="handleDeleteBatch"
            v-hasPermi="['c2c:order:delete']"
        >
          批量删除
        </el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

            <el-table
          v-loading="loading"
          :data="list"
          :stripe="true"
          :show-overflow-tooltip="true"
          @selection-change="handleRowCheckboxChange"
      >
        <el-table-column type="selection" width="55" />
            <el-table-column label="主键ID" align="center" prop="id" />
      <el-table-column label="挂单用户ID" align="center" prop="userId" />
      <el-table-column label="挂单类型：1=BUY买入，2=SELL卖出" align="center" prop="type" />
      <el-table-column label="挂单总额（USDT数量）" align="center" prop="totalAmount" />
      <el-table-column label="剩余可成交额（USDT数量）" align="center" prop="remainingAmount" />
      <el-table-column label="单价（CNY/USDT）" align="center" prop="price" />
      <el-table-column label="订单状态：0=待接单，1=部分成交，2=完成，3=取消" align="center" prop="status" />
      <el-table-column label="创建时间" align="center" prop="createTime" width="180">
        <template v-slot="scope">
          <span>{{ parseTime(scope.row.createTime) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="订单过期时间（超过此时间未成交则自动取消）" align="center" prop="expireTime" width="180">
        <template v-slot="scope">
          <span>{{ parseTime(scope.row.expireTime) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template v-slot="scope">
          <el-button size="mini" type="text" icon="el-icon-edit" @click="openForm(scope.row.id)"
                     v-hasPermi="['c2c:order:update']">修改</el-button>
          <el-button size="mini" type="text" icon="el-icon-delete" @click="handleDelete(scope.row)"
                     v-hasPermi="['c2c:order:delete']">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    <!-- 分页组件 -->
    <pagination v-show="total > 0" :total="total" :page.sync="queryParams.pageNo" :limit.sync="queryParams.pageSize"
                @pagination="getList"/>
    <!-- 对话框(添加 / 修改) -->
    <OrderForm ref="formRef" @success="getList" />
    </div>
</template>

<script>
import * as OrderApi from '@/api/c2c/order';
import OrderForm from './OrderForm.vue';
export default {
  name: "Order",
  components: {
          OrderForm,
  },
  data() {
    return {
      // 遮罩层
      loading: true,
      // 导出遮罩层
      exportLoading: false,
      // 显示搜索条件
      showSearch: true,
              // 总条数
        total: 0,
      // C2C挂单表（买卖双方的挂单信息）列表
      list: [],
      // 是否展开，默认全部展开
      isExpandAll: true,
      // 重新渲染表格状态
      refreshTable: true,
      // 选中行
      currentRow: {},
      checkedIds: [],
      // 查询参数
      queryParams: {
                    pageNo: 1,
            pageSize: 10,
        userId: null,
        type: null,
        totalAmount: null,
        remainingAmount: null,
        price: null,
        status: null,
        createTime: [],
        expireTime: [],
      },
            };
  },
  created() {
    this.getList();
  },
  methods: {
    /** 查询列表 */
    async getList() {
      try {
      this.loading = true;
              const res = await OrderApi.getOrderPage(this.queryParams);
        this.list = res.data.list;
        this.total = res.data.total;
      } finally {
        this.loading = false;
      }
    },
    /** 搜索按钮操作 */
    handleQuery() {
      this.queryParams.pageNo = 1;
      this.getList();
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.resetForm("queryForm");
      this.handleQuery();
    },
    /** 添加/修改操作 */
    openForm(id) {
      this.$refs["formRef"].open(id);
    },
    /** 删除按钮操作 */
    async handleDelete(row) {
      const id = row.id;
      await this.$modal.confirm('是否确认删除C2C挂单表（买卖双方的挂单信息）编号为"' + id + '"的数据项?')
      try {
       await OrderApi.deleteOrder(id);
       await this.getList();
       this.$modal.msgSuccess("删除成功");
      } catch {}
    },
    /** 批量删除C2C挂单表（买卖双方的挂单信息） */
    async handleDeleteBatch() {
      await this.$modal.confirm('是否确认删除?')
      try {
        await OrderApi.deleteOrderList(this.checkedIds);
        this.checkedIds = [];
        await this.getList();
        this.$modal.msgSuccess("删除成功");
      } catch {}
    },
    handleRowCheckboxChange(records) {
      this.checkedIds = records.map((item) => item.id);
    },
    /** 导出按钮操作 */
    async handleExport() {
      await this.$modal.confirm('是否确认导出所有C2C挂单表（买卖双方的挂单信息）数据项?');
      try {
        this.exportLoading = true;
        const data = await OrderApi.exportOrderExcel(this.queryParams);
        this.$download.excel(data, 'C2C挂单表（买卖双方的挂单信息）.xls');
      } catch {
      } finally {
        this.exportLoading = false;
      }
    },
              }
};
</script>
