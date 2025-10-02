<template>
  <div class="app-container">
    <!-- 对话框(添加 / 修改) -->
    <el-dialog :title="dialogTitle" :visible.sync="dialogVisible" width="45%" v-dialogDrag append-to-body>
      <el-form ref="formRef" :model="formData" :rules="formRules" v-loading="formLoading" label-width="100px">
                    <el-form-item label="用户ID" prop="userId">
                      <el-input v-model="formData.userId" placeholder="请输入用户ID" />
                    </el-form-item>
                    <el-form-item label="可用余额" prop="balance">
                      <el-input v-model="formData.balance" placeholder="请输入可用余额" />
                    </el-form-item>
                    <el-form-item label="冻结余额" prop="frozenBalance">
                      <el-input v-model="formData.frozenBalance" placeholder="请输入冻结余额" />
                    </el-form-item>
                    <el-form-item label="累计充值" prop="totalRecharge">
                      <el-input v-model="formData.totalRecharge" placeholder="请输入累计充值" />
                    </el-form-item>
                    <el-form-item label="累计提现" prop="totalWithdraw">
                      <el-input v-model="formData.totalWithdraw" placeholder="请输入累计提现" />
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
  import * as WalletAccountApi from '@/api/c2c/walletaccount';
      export default {
    name: "WalletAccountForm",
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
                            userId: undefined,
                            balance: undefined,
                            frozenBalance: undefined,
                            totalRecharge: undefined,
                            totalWithdraw: undefined,
        },
        // 表单校验
        formRules: {
                        userId: [{ required: true, message: '用户ID不能为空', trigger: 'blur' }],
                        balance: [{ required: true, message: '可用余额不能为空', trigger: 'blur' }],
                        frozenBalance: [{ required: true, message: '冻结余额不能为空', trigger: 'blur' }],
                        totalRecharge: [{ required: true, message: '累计充值不能为空', trigger: 'blur' }],
                        totalWithdraw: [{ required: true, message: '累计提现不能为空', trigger: 'blur' }],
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
            const res = await WalletAccountApi.getWalletAccount(id);
            this.formData = res.data;
            this.title = "修改C2C用户钱包账户";
          } finally {
            this.formLoading = false;
          }
        }
        this.title = "新增C2C用户钱包账户";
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
            await WalletAccountApi.updateWalletAccount(data);
            this.$modal.msgSuccess("修改成功");
            this.dialogVisible = false;
            this.$emit('success');
            return;
          }
          // 添加的提交
          await WalletAccountApi.createWalletAccount(data);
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
                            userId: undefined,
                            balance: undefined,
                            frozenBalance: undefined,
                            totalRecharge: undefined,
                            totalWithdraw: undefined,
        };
        this.resetForm("formRef");
      }
    }
  };
</script>