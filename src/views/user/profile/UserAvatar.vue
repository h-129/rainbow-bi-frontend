<template>
  <div id="edit_profile_div">
    <div class="avatar_div">
      <a-upload
          :action="uploadUrl"
          :headers="headers"
          :showUploadList="false"
          name="file"
          @change="handleChange"
      >
        <img v-if="imageUrl" :src="imageUrl" alt="头像" style="border-radius: 50%" width="100%"/>
        <div v-else>
          <loading-outlined v-if="loading"/>
          <plus-outlined v-else/>
        </div>
      </a-upload>
    </div>
  </div>
</template>

<script setup>
import {userStore} from "@/stores/user/index.js";
import {computed, onMounted, ref} from "vue";
import {PlusOutlined, LoadingOutlined} from "@ant-design/icons-vue";
import {message} from "ant-design-vue";

const props = defineProps({
  avatarUrl: {
    type: String,
    default: ''
  }
})
const imageUrl = ref('')
const loading = ref(false)
const uStore = userStore()
const uploadUrl = "/api/common/upload/image"
const headers = {
  Authorization: 'Bearer ' + uStore.getToken
}
//处理上传文件改变时的状态
const handleChange = ({file}) => {
  if (file.status === 'uploading') {
    loading.value = true
    return
  }
  if (file.status === 'done') {
    loading.value = false
    imageUrl.value = file.response.data.url
    message.success(`${file.name} 上传成功.`);
    //通知父组件
    emit('update-avatar', file.response.data.url)
  }
  if (file.status === 'error') {
    message.error(`${file.name} 上传失败.`);
  }
}
//发送事件
const emit = defineEmits(['update-avatar'])
onMounted(() => {
  //首次加载来自props的avatarUrl
  imageUrl.value = props.avatarUrl
})
</script>

<style lang="scss" scoped>
#edit_profile_div {
  .avatar_div {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100px;
    height: 100px;
    border-radius: 50%;
  }

}
</style>