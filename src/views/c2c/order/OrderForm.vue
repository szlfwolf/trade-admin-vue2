<template>
  <div class="app-container">
    <!-- 对话框(添加 / 修改) -->
    <el-dialog :title="dialogTitle" :visible.sync="dialogVisible" width="45%" v-dialogDrag append-to-body>
      <el-form ref="formRef" :model="formData" :rules="formRules" v-loading="formLoading" label-width="100px">
                    <el-form-item label="挂单用户ID" prop="userId">
                      <el-input v-model="formData.userId" placeholder="请输入挂单用户ID" />
                    </el-form-item>
                    <el-form-item label="挂单类型：1=BUY买入，2=SELL卖出" prop="type">
                      <el-select v-model="formData.type" placeholder="请选择挂单类型：1=BUY买入，2=SELL卖出">
                            <el-option label="请选择字典生成" value="" />
                      </el-select>
                    </el-form-item>
                    <el-form-item label="挂单总额（USDT数量）" prop="totalAmount">
                      <el-input v-model="formData.totalAmount" placeholder="请输入挂单总额（USDT数量）" />
                    </el-form-item>
                    <el-form-item label="剩余可成交额（USDT数量）" prop="remainingAmount">
                      <el-input v-model="formData.remainingAmount" placeholder="请输入剩余可成交额（USDT数量）" />
                    </el-form-item>
                    <el-form-item label="单价（CNY/USDT）" prop="price">
                      <el-input v-model="formData.price" placeholder="请输入单价（CNY/USDT）" />
                    </el-form-item>
                    <el-form-item label="订单状态：0=待接单，1=部分成交，2=完成，3=取消" prop="status">
                      <el-radio-group v-model="formData.status">
                            <el-radio label="1">请选择字典生成</el-radio>
                      </el-radio-group>
                    </el-form-item>
                    <el-form-item label="订单过期时间（超过此时间未成交则自动取消）" prop="expireTime">
                      <el-date-picker clearable v-model="formData.expireTime" type="date" value-format="timestamp" placeholder="选择订单过期时间（超过此时间未成交则自动取消）" />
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
  import * as OrderApi from '@/api/c2c/order';
      export default {
    name: "OrderForm",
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
                            type: undefined,
                            totalAmount: undefined,
                            remainingAmount: undefined,
                            price: undefined,
                            status: undefined,
                            expireTime: undefined,
        },
        // 表单校验
        formRules: {
                        userId: [{ required: true, message: '挂单用户ID不能为空', trigger: 'blur' }],
                        type: [{ required: true, message: '挂单类型：1=BUY买入，2=SELL卖出不能为空', trigger: 'change' }],
                        totalAmount: [{ required: true, message: '挂单总额（USDT数量）不能为空', trigger: 'blur' }],
                        remainingAmount: [{ required: true, message: '剩余可成交额（USDT数量）不能为空', trigger: 'blur' }],
                        price: [{ required: true, message: '单价（CNY/USDT）不能为空', trigger: 'blur' }],
                        status: [{ required: true, message: '订单状态：0=待接单，1=部分成交，2=完成，3=取消不能为空', trigger: 'blur' }],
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
            const res = await OrderApi.getOrder(id);
            this.formData = res.data;
            this.title = "修改C2C挂单表（买卖双方的挂单信息）";
          } finally {
            this.formLoading = false;
          }
        }
        this.title = "新增C2C挂单表（买卖双方的挂单信息）";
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
            await OrderApi.updateOrder(data);
            this.$modal.msgSuccess("修改成功");
            this.dialogVisible = false;
            this.$emit('success');
            return;
          }
          // 添加的提交
          await OrderApi.createOrder(data);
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
                            type: undefined,
                            totalAmount: undefined,
                            remainingAmount: undefined,
                            price: undefined,
                            status: undefined,
                            expireTime: undefined,
        };
        this.resetForm("formRef");
      }
    }
  };
</script>