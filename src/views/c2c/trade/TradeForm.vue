<template>
  <div class="app-container">
    <!-- 对话框(添加 / 修改) -->
    <el-dialog :title="dialogTitle" :visible.sync="dialogVisible" width="45%" v-dialogDrag append-to-body>
      <el-form ref="formRef" :model="formData" :rules="formRules" v-loading="formLoading" label-width="100px">
                    <el-form-item label="关联的挂单ID" prop="orderId">
                      <el-input v-model="formData.orderId" placeholder="请输入关联的挂单ID" />
                    </el-form-item>
                    <el-form-item label="接单用户ID（买家/卖家）" prop="takerId">
                      <el-input v-model="formData.takerId" placeholder="请输入接单用户ID（买家/卖家）" />
                    </el-form-item>
                    <el-form-item label="交易金额（USDT数量）" prop="amount">
                      <el-input v-model="formData.amount" placeholder="请输入交易金额（USDT数量）" />
                    </el-form-item>
                    <el-form-item label="交易状态：0=进行中，1=买家已付款，2=已放币，3=取消" prop="status">
                      <el-radio-group v-model="formData.status">
                            <el-radio label="1">请选择字典生成</el-radio>
                      </el-radio-group>
                    </el-form-item>
                    <el-form-item label="买家付款超时时间（未付款则交易失败）" prop="payExpireTime">
                      <el-date-picker clearable v-model="formData.payExpireTime" type="date" value-format="timestamp" placeholder="选择买家付款超时时间（未付款则交易失败）" />
                    </el-form-item>
                    <el-form-item label="卖家放币超时时间（未放币则系统自动放币）" prop="releaseExpireTime">
                      <el-date-picker clearable v-model="formData.releaseExpireTime" type="date" value-format="timestamp" placeholder="选择卖家放币超时时间（未放币则系统自动放币）" />
                    </el-form-item>
      </el-form>
              <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm" :disabled="formLoading">确 定</el-button>
        <el-button @click="dialogVisible = false">取 消</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
  import * as TradeApi from '@/api/c2c/trade';
      export default {
    name: "TradeForm",
    components: {
                    },
    data() {
      return {
        // 弹出层标题
        dialogTitle: "",
        // 是否显示弹出层
        dialogVisible: false,
        // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
        formLoading: false,
        // 表单参数
        formData: {
                            id: undefined,
                            orderId: undefined,
                            takerId: undefined,
                            amount: undefined,
                            status: undefined,
                            payExpireTime: undefined,
                            releaseExpireTime: undefined,
        },
        // 表单校验
        formRules: {
                        orderId: [{ required: true, message: '关联的挂单ID不能为空', trigger: 'blur' }],
                        takerId: [{ required: true, message: '接单用户ID（买家/卖家）不能为空', trigger: 'blur' }],
                        amount: [{ required: true, message: '交易金额（USDT数量）不能为空', trigger: 'blur' }],
                        status: [{ required: true, message: '交易状态：0=进行中，1=买家已付款，2=已放币，3=取消不能为空', trigger: 'blur' }],
        },
                        };
    },
    methods: {
      /** 打开弹窗 */
     async open(id) {
        this.dialogVisible = true;
        this.reset();
        // 修改时，设置数据
        if (id) {
          this.formLoading = true;
          try {
            const res = await TradeApi.getTrade(id);
            this.formData = res.data;
            this.title = "修改C2C交易表（买家接单生成的交易记录）";
          } finally {
            this.formLoading = false;
          }
        }
        this.title = "新增C2C交易表（买家接单生成的交易记录）";
              },
      /** 提交按钮 */
      async submitForm() {
        // 校验主表
        await this.$refs["formRef"].validate();
                  this.formLoading = true;
        try {
          const data = this.formData;
                  // 修改的提交
          if (data.id) {
            await TradeApi.updateTrade(data);
            this.$modal.msgSuccess("修改成功");
            this.dialogVisible = false;
            this.$emit('success');
            return;
          }
          // 添加的提交
          await TradeApi.createTrade(data);
          this.$modal.msgSuccess("新增成功");
          this.dialogVisible = false;
          this.$emit('success');
        } finally {
          this.formLoading = false;
        }
      },
                      /** 表单重置 */
      reset() {
        this.formData = {
                            id: undefined,
                            orderId: undefined,
                            takerId: undefined,
                            amount: undefined,
                            status: undefined,
                            payExpireTime: undefined,
                            releaseExpireTime: undefined,
        };
        this.resetForm("formRef");
      }
    }
  };
</script>