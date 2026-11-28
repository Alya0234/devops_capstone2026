terraform {
  required_version = ">= 1.0"
}

resource "local_file" "capstone_config" {
  filename = "${path.module}/capstone-infrastructure.txt"
  content  = "DevOps Capstone Infrastructure Provisioned by Terraform"
}
