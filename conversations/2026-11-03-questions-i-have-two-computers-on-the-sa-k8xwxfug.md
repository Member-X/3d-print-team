---
thread: k8xwxfug
agent: 3d-director
title: Questions: I have two computers on the same network, but not in a doma
status: archived
updated: 2026-12-13T19:27:48.252Z
---

# Questions: I have two computers on the same network, but not in a doma

## You · 2026-11-03 10:42

Questions: I have two computers on the same network, but not in a domain or workgroup. Hyper-v is installed on both I want to migrate the VMs from one (Nvidia) to the other (Falcon) how do I do that. I need detailed steps

## Director · 2026-11-03 10:43

Delegation check: nobody on the 3D-printing team or the sub-contractor list fits a Hyper-V migration question, so I'm answering it myself.

### Short answer
Live Migration needs a domain (or at least Kerberos). Your two PCs are in neither a domain nor a workgroup trust setup, so use **Export → copy → Import**. It's reliable, and it needs downtime for each VM.

### Before you start
- Falcon needs the same or newer Windows and Hyper-V version than Nvidia. A newer host can import older VMs. An older host usually can't import newer ones.
- Check free disk space on Falcon. It must hold the full size of each VM's virtual disks (VHDX files).
- Both machines need to reach each other on the network, either by file share or by an external drive. A USB or external drive is the simplest and often the fastest.
- If a VM uses a **virtual switch**, GPU passthrough, or pass-through physical disks, note that. These don't carry over and need recreating on Falcon.

### Part 1: Export on Nvidia
**Using Hyper-V Manager:**
1. Open Hyper-V Manager and shut down the VM. Exporting a running VM is possible, but a clean shutdown is safer.
2. Right-click the VM and choose **Export…**.
3. Pick a folder with enough space, such as `D:\Export` or an external drive, and click **Export**.
4. Repeat for each VM. A folder named after the VM is created for each one.

**Using PowerShell (as Administrator):**
```powershell
### one VM
Export-VM -Name "MyVM" -Path "D:\Export"

### all VMs
Get-VM | Export-VM -Path "D:\Export"
```
Each export folder contains `Virtual Hard Disks`, `Virtual Machines` and `Snapshots`.

### Part 2: Move the files to Falcon
**Option A: external drive.** Copy `D:\Export` to the drive, then plug it into Falcon.

**Option B: network copy.**
1. On Falcon, create a folder (for example `D:\Import`) and share it. Right-click it, choose Properties, then Sharing, then Advanced Sharing.
2. Make sure Falcon has a local user account with a password. Standalone PCs need this for authentication.
3. On Nvidia, run this in File Explorer's address bar or PowerShell:
   ```powershell
   net use \\FALCON\Import /user:FALCON\youruser
   robocopy D:\Export \\FALCON\Import /E /Z /MT:8
   ```
   If Falcon isn't found by name, use its IP address instead, such as `\\192.168.1.50\Import`.
4. If the share is blocked, check that **File and Printer Sharing** is allowed in Windows Firewall, and that the network profile is **Private**, not Public.

### Part 3: Import on Falcon
**Using Hyper-V Manager:**
1. Click **Import Virtual Machine…** and then Next.
2. Browse to the exported VM folder (the one that contains `Virtual Machines`).
3. Choose an import type:
   - **Register in place**: uses the files where they are. The VM keeps its ID. This is fine if the files are already where you want them.
   - **Restore** (the default): copies the files to Hyper-V's default folders and keeps the same ID. Choose this if you want the files moved to Falcon's default locations.
   - **Copy**: creates a new VM ID. Use this if you want to import the same VM more than once, or if the original is still running.
4. If a **compatibility report** appears, fix what it flags. The usual issue is the virtual switch. Select a switch that exists on Falcon, or choose Not connected.
5. Finish the wizard.

**Using PowerShell:**
```powershell
### check compatibility first
Compare-VM -Path "D:\Import\MyVM\Virtual Machines\<GUID>.vmcx"

### import (copy with new ID, files stored in D:\VMs)
Import-VM -Path "D:\Import\MyVM\Virtual Machines\<GUID>.vmcx" -Copy -VirtualMachinePath "D:\VMs" -VhdDestinationPath "D:\VMs\MyVM"
```
Use `-Register` instead of `-Copy` to register in place. Omit both switches to restore with the same ID.

### Part 4: Fix things up on Falcon
1. **Create a virtual switch** if none exists. In Virtual Switch Manager, make an External switch bound to Falcon's NIC. Then reconnect each VM's network adapter to it.
2. **Check the VM's settings.** Confirm the memory, processor count and boot disk. Check that the file paths in Settings → Hard Drive are correct.
3. **Start the VM** and log in. Check the network, and confirm the IP address is right. A static IP may need changing, and a DHCP VM will get a new lease.
4. **Update Integration Services** if the guest OS is old.
5. If the VM is Windows, you may be asked to **re-activate** it, since the hardware ID changed.
6. Check **checkpoints**. Exported checkpoints come across, but it's cleaner to merge them first (delete the checkpoints on Nvidia before exporting). That can also shrink the export.

### Things that may go wrong
- **"Incompatible" or the VM won't import:** Falcon's Hyper-V version is older, or the CPU differs. Turn on *Migrate to a physical computer with a different processor version* in the VM's Processor compatibility settings on Nvidia before you export.
- **Gen 2 VM won't boot:** check Settings → Security. Secure Boot templates for Linux guests (Microsoft UEFI Certificate Authority) need to be set correctly.
- **Access denied when importing from a share:** copy the files to a local folder on Falcon first, then import from there.
- **GPU or USB passthrough:** not portable. Re-add these on Falcon by hand.

### Alternative if you want to avoid downtime
You could set up **CredSSP-based Live Migration** between the two. It's fiddly without a domain and requires the same Windows login on both machines, along with several Hyper-V and firewall settings. For a one-time move, Export/Import is simpler and safer.

If you tell me the Windows versions on each machine and the VM sizes, I can tailor the steps, for example the best copy method or how to handle GPU passthrough.

## You · 2026-11-03 10:45

Nvidia is Win11 Pro Hyper-V 10.0.26100.7019, Falcon is Windows Server 24H2, Hyper-V 10.0.26100.33158

## Director · 2026-11-03 10:46

Delegation check: nobody on the 3D-printing team or the sub-contractor list fits a Hyper-V migration, so I'm answering it myself.

Your versions help. Nvidia is Windows 11 Pro 24H2 (build 26100) and Falcon is Windows Server 2025 (also build 26100). Falcon is the same generation as Nvidia or newer, so VMs will import cleanly with no version-compatibility problems. The steps below are the same as before, adjusted for these two machines.

### Which method
Use **Export, copy, Import**. Live Migration between two standalone PCs would need certificate-based authentication, which is only partly supported for standalone hosts. It also isn't worth the setup for a one-time move. The steps below assume you accept some downtime per VM.

### Step 0: Check each VM on Nvidia
Run this in an elevated PowerShell on Nvidia:
```powershell
Get-VM | Select Name, Generation, Version, State, @{n='vTPM';e={(Get-VMSecurity $_.Name).TpmEnabled}}
Get-VM | Get-VMHardDiskDrive | Select VMName, Path
Get-VMCheckpoint -VMName *
```
Look for three things:
1. **vTPM = True.** This usually means Windows 11 guests. See the vTPM section below. It's the most likely thing to catch you out.
2. **Checkpoints.** Delete or merge them before exporting, or the export will be larger and slower.
3. **Pass-through disks or GPU partitioning.** These don't move. Recreate them on Falcon.

### Step 1: Export on Nvidia
Shut the VM down cleanly, then run:
```powershell
Stop-VM -Name "MyVM"
Export-VM -Name "MyVM" -Path "E:\Export"
```
To export every VM:
```powershell
Get-VM | Stop-VM
Get-VM | Export-VM -Path "E:\Export"
```
`E:` can be an external drive. If you use one, you can skip Step 2.

### Step 2: Get the files to Falcon
**External drive:** plug it into Falcon.

**Network copy:**
1. On Falcon, create `D:\Import` and share it:
   ```powershell
   New-Item D:\Import -ItemType Directory
   New-SmbShare -Name Import -Path D:\Import -FullAccess "FALCON\youruser"
   ```
   `youruser` must be a local account on Falcon with a password.
2. Make sure Falcon's network profile is Private, and that the File and Printer Sharing firewall rules are enabled:
   ```powershell
   Get-NetConnectionProfile
   Set-NetConnectionProfile -InterfaceAlias "Ethernet" -NetworkCategory Private
   Enable-NetFirewallRule -DisplayGroup "File and Printer Sharing"
   ```
3. On Nvidia, copy the files:
   ```powershell
   net use \\FALCON\Import /user:FALCON\youruser
   robocopy E:\Export \\FALCON\Import /E /Z /MT:8
   ```
   If the name `FALCON` doesn't resolve, use Falcon's IP address instead.

### Step 3: If a VM has a vTPM (Windows 11 guests)
The vTPM is protected by certificates stored on the host. Without them, the VM imports but **won't start** on Falcon. Do this before you import:

1. On Nvidia, open `certlm.msc` (Local Computer certificates).
2. Under **Shielded VM Local Certificates**, find the two certificates for this host: *Shielded VM Encryption Certificate (UntrustedGuardian)* and *Shielded VM Signing Certificate (UntrustedGuardian)*.
3. Export each one with its **private key** as a .pfx file, and set a password.
4. Copy the .pfx files to Falcon.
5. On Falcon, open `certlm.msc` and import both into the **Shielded VM Local Certificates** store (create it if it's missing). Use the same password, and make sure the private key is included.

If it still won't start, the alternative is to turn the vTPM off on Nvidia before export. That breaks BitLocker or anything else the guest has tied to the TPM, so suspend BitLocker in the guest first. Re-enable the TPM on Falcon afterwards.

### Step 4: Import on Falcon
Check compatibility first:
```powershell
Compare-VM -Path "D:\Import\MyVM\Virtual Machines\<GUID>.vmcx"
```
The `<GUID>.vmcx` file is in the export's `Virtual Machines` folder. Then import:
```powershell
### restore: keeps the VM's ID and moves files into the Falcon folders you choose
Import-VM -Path "D:\Import\MyVM\Virtual Machines\<GUID>.vmcx" -Copy -GenerateNewId -VirtualMachinePath "D:\Hyper-V\MyVM" -VhdDestinationPath "D:\Hyper-V\MyVM\Virtual Hard Disks"
```
- Use `-Copy` without `-GenerateNewId` to copy and keep the original ID. That's fine because the original won't be running on Falcon.
- Use `-Register` to run from where the files already are.
- If Compare-VM reports a missing switch, create one first (Step 5) and import with the incompatibility fixed.

In Hyper-V Manager (if Falcon has the desktop version), the equivalent is Import Virtual Machine, then pick the folder, then Copy or Restore.

### Step 5: Set up Falcon
1. Create an external virtual switch:
   ```powershell
   Get-NetAdapter
   New-VMSwitch -Name "External" -NetAdapterName "Ethernet" -AllowManagementOS $true
   ```
2. Connect each VM's network adapter:
   ```powershell
   Get-VM | Get-VMNetworkAdapter | Connect-VMNetworkAdapter -SwitchName "External"
   ```
3. If the CPUs differ between the machines, a VM that failed to start with a processor error needs this (VM off):
   ```powershell
   Set-VMProcessor -VMName "MyVM" -CompatibilityForMigrationEnabled $true
   ```
4. Start the VM:
   ```powershell
   Start-VM -Name "MyVM"
   ```
5. Check the guest's IP, DNS and activation. Windows guests may ask to reactivate because the virtual hardware changed.
6. Update integration services in the guest if it's an older OS. Windows Update does this for current versions.

### Step 6: Clean up
Once each VM is confirmed working on Falcon, delete the originals from Nvidia and the exports from both machines. Keep the exports for a few days first in case something goes wrong.

### Quick troubleshooting
| Symptom | Likely cause and fix |
|---|---|
| VM won't start, mentions key protector or TPM | The certificates from Step 3 are missing on Falcon |
| Processor-feature error on start | Enable CompatibilityForMigrationEnabled (Step 5) |
| Import reports missing switch | Create the switch and reconnect the adapter |
| Access denied during copy | Check the Falcon local account, share permissions and NTFS permissions on `D:\Import` |
| Gen 2 Linux VM won't boot | Settings, Security: set the Secure Boot template to *Microsoft UEFI Certificate Authority* |

Is Falcon a Server Core install (no desktop) or Desktop Experience? If it's Core, everything above works as is, since I've given PowerShell for every step. If any of your VMs have a TPM or use GPU partitioning, tell me and I'll walk through those in more detail.
