<template>
  <div class="footer">
    <span>Copyright © 2025 <strong>My Vue App</strong></span>
  </div>
</template>
<script>
export default {
 name: 'Footer',
};
</script>
<style>
    .footer {
        grid-area: footer;
        background-color: #DDD;
        color: #333;

        display: flex;
        align-items: center;
        justify-content: center;
        padding-right: 10px;
    }
</style>