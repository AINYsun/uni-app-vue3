<template>
  <!-- <view class="content">
    <image class="logo" src="/static/logo.png" />
    <view class="text-area">
      <text class="title">{{ title }}</text>
    </view>
  </view> -->
  <!-- 本示例未包含完整css，获取外链css请参考上文，在hello uni-app项目中查看 -->
  <view>
    <view>
      <form @submit="formSubmit" @reset="formReset">
        <view>
			<picker @change="bindPickerChange" :value="data.index" :range="data.array">
				<view class="picker">
					当前选择：{{data.array[data.index]}}
				</view>
			</picker>
		</view>
        <view class="uni-form-item uni-column">
          <view class="title">switch</view>
          <view>
            <switch name="switch" />
          </view>
        </view>
        <view class="uni-form-item uni-column">
          <view class="title">radio</view>
          <radio-group name="radio">
            <label>
              <radio value="radio1" /><text>选项一</text>
            </label>
            <label>
              <radio value="radio2" /><text>选项二</text>
            </label>
          </radio-group>
        </view>
        <view class="uni-form-item uni-column">
          <view class="title">checkbox</view>
          <checkbox-group name="checkbox">
            <label>
              <checkbox value="checkbox1" /><text>选项一</text>
            </label>
            <label>
              <checkbox value="checkbox2" /><text>选项二</text>
            </label>
          </checkbox-group>
        </view>
        <view class="uni-form-item uni-column">
          <view class="title">slider</view>
          <slider value="50" name="slider" show-value></slider>
        </view>
        <view class="uni-form-item uni-column">
          <view class="title">input</view>
          <input class="uni-input" name="input" placeholder="这是一个输入框" />
        </view>
        <view class="uni-btn-v">
          <button form-type="submit">Submit</button>
          <button type="default" form-type="reset">Reset</button>
        </view>
      </form>
    </view>
  </view>

</template>

<script setup lang="ts">
import { reactive, ref } from 'vue';
const title = ref('Hello');

const data = reactive({
  index: 0,
  array: []
});

const formSubmit = (e: any) => {
  console.log('form发生了submit事件，携带数据为：' + JSON.stringify(e.detail.value))
  const formdata = e.detail.value
  uni.showModal({
    content: '表单数据内容：' + JSON.stringify(formdata),
    showCancel: false
  });
}

const formReset = () => {
  console.log('form发生了reset事件')
}

const bindPickerChange = (e: any) => {
  data.index = e.target.value
}



</script>

<style>
.content {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.logo {
  height: 200rpx;
  width: 200rpx;
  margin-top: 200rpx;
  margin-left: auto;
  margin-right: auto;
  margin-bottom: 50rpx;
}

.text-area {
  display: flex;
  justify-content: center;
}

.title {
  font-size: 36rpx;
  color: #8f8f94;
}

.uni-form-item .title {
  padding: 20rpx 0;
}
</style>
