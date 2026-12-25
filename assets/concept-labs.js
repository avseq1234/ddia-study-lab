/* Local, deterministic teaching models. No network, backend or measured timings. */
(function (root) {
  'use strict';
  /* Traditional Chinese, keyed by the English text: labs used by translated
     chapters plus the shared controls. A missing entry falls back to English. */
  const ZH = {
    "Can a restore resurrect deleted data?": "還原備份會讓已刪除的資料復活嗎？",
    "Revoke consent and delete a profile, then restore an older backup.": "撤回同意並刪除個人資料，再還原較舊的備份。",
    "A local engineering model, not a legal compliance assessment. A durable deletion ledger survives this restore and is applied before restored data is served.": "這是本地的工程模型，不是法律遵循的評估。持久的刪除帳本不受這次還原影響，並在提供還原的資料之前套用。",
    "Consent / deletion ledger": "同意／刪除帳本",
    "Live profile": "目前的個人資料",
    "Old backup": "舊備份",
    "Restore without deletion ledger": "還原時沒有刪除帳本",
    "Retain and enforce deletion ledger": "保留並執行刪除帳本",
    "Revoke consent and delete": "撤回同意並刪除",
    "Restore old backup": "還原舊備份",
    "Keep a durable deletion marker outside the restored snapshot.": "在還原的快照之外，保留持久的刪除標記。",
    "Live profile deleted. The older backup still contains it.": "目前的個人資料已刪除。較舊的備份仍然含有它。",
    "The restore consulted the retained deletion ledger before serving; the profile remains absent.": "還原程序在提供服務之前查閱了保留的刪除帳本；個人資料仍然不存在。",
    "An old backup can contain a profile that was deleted later.": "舊備份可能含有後來才刪除的個人資料。",
    "The restore resurrected the profile despite revoked consent. A deletion must propagate across restore paths.": "即使已撤回同意，還原仍讓個人資料復活了。刪除必須傳播到所有還原路徑。",
    "Patrols follow the data they create": "巡邏跟著自己產生的資料走",
    "Two districts have the same real crime. Choose the patrol policy and run two rounds.": "兩個地區的實際犯罪相同。選擇巡邏政策，並執行兩輪。",
    "Recorded incidents start at A=6, B=5, while real crime is equal. You only record what you patrol. The top policy patrols the higher count; the audit policy splits patrols.": "記錄的事件一開始是 A=6、B=5，而實際犯罪相同。只有巡邏的地方才會留下記錄。上方的政策巡邏數字較高的地區；稽核的政策則平均分配巡邏。",
    "Recorded incidents": "記錄的事件",
    "Policy": "政策",
    "Real crime": "實際犯罪",
    "Patrol the higher count": "巡邏數字較高的地區",
    "Split patrols evenly": "平均分配巡邏",
    "Run a round": "執行一輪",
    "Both districts get coverage.": "兩個地區都有巡邏。",
    "Recorded A=9, B=8; real crime is still equal.": "記錄 A=9、B=8；實際犯罪仍然相同。",
    "Recorded A=12, B=11; real crime is still equal.": "記錄 A=12、B=11；實際犯罪仍然相同。",
    "All patrols go where the data is highest.": "所有巡邏都到資料最高的地方。",
    "Recorded A=11, B=5; real crime is still equal.": "記錄 A=11、B=5；實際犯罪仍然相同。",
    "Recorded A=16, B=5; real crime is still equal.": "記錄 A=16、B=5；實際犯罪仍然相同。",
    "No protected attribute, still biased": "沒有受保護特徵，仍然有偏見",
    "Remove the protected attribute from a lending model, train it, then try to measure fairness.": "從貸款模型移除受保護特徵，訓練它，再試著衡量公平性。",
    "Postcode correlates with group membership, so the model reconstructs it. Group labels kept only for auditing let you see the gap and correct for it.": "郵遞區號和群體身分相關，所以模型會把它重建出來。只為稽核而保留群體標籤，才能看見差距並修正。",
    "Training data": "訓練資料",
    "Model": "模型",
    "Acceptance by group": "各群體的核准率",
    "Delete the group column everywhere": "在所有地方刪除群體欄位",
    "Remove it from the model, keep it for audit": "從模型移除，但為稽核保留",
    "Train using postcode and income": "用郵遞區號和收入訓練",
    "Measure acceptance by group": "衡量各群體的核准率",
    "Adjust thresholds per audit result": "依稽核結果調整門檻",
    "Ship it": "上線",
    "The model never sees it; the audit table does.": "模型從未看到它；稽核表格則有。",
    "Postcode carries most of what the group column carried.": "郵遞區號帶有群體欄位的大部分資訊。",
    "The audit table shows a 30-point gap.": "稽核表格顯示 30 個百分點的差距。",
    "The gap shrank to 5 points, and you can show the evidence.": "差距縮小到 5 個百分點，而且能提出證據。",
    "No group labels exist anywhere.": "任何地方都沒有群體標籤。",
    "Without labels you can only see one overall number: the gap is invisible.": "沒有標籤，就只能看到一個整體數字：看不見差距。",
    "The model ships. The unfairness is real, just unmeasured.": "模型上線了。不公平是真實的，只是沒有衡量。",
    "Rebuild a projection from its source": "從來源重建投影",
    "Two confirmed orders feed a derived total. Corrupt the projection, then choose a recovery source.": "兩筆已確認的訂單供給一個衍生的總額。先損壞投影，再選擇復原的來源。",
    "The source log retains both committed events. Rebuild folds into a fresh projection and swaps it in; replaying into an existing counter would require deduplication.": "來源日誌保留兩個已提交的事件。重建時，把它們累加到全新的投影，再切換上線；如果重播到既有的計數器，就需要去重。",
    "Authoritative events": "權威事件",
    "Projection builder": "投影建立器",
    "Derived total": "衍生總額",
    "Lose derived state": "失去衍生狀態",
    "Rebuild from source log": "從來源日誌重建",
    "Copy the empty projection": "複製空的投影",
    "Replay next source event": "重播下一個來源事件",
    "The projection is empty; authoritative events remain untouched.": "投影是空的；權威事件沒有受到影響。",
    "Copying a broken derivative cannot recover the missing facts. The source is still available.": "複製壞掉的衍生資料，無法找回缺少的事實。來源仍然可用。",
    "Create a new empty projection and read the authoritative events.": "建立新的空投影，並讀取權威事件。",
    "Folded 1/2 events; total=10. Rebuild is complete only after the retained source is consumed.": "已累加 1/2 個事件；總額=10。必須處理完保留的來源，重建才算完成。",
    "Folded 2/2 events; total=30. Rebuild is complete only after the retained source is consumed.": "已累加 2/2 個事件；總額=30。必須處理完保留的來源，重建才算完成。",
    "Two people claim the same username": "兩個人搶同一個使用者名稱",
    "Choose how requests are routed, send two claims for alice at once, then process them.": "選擇如何路由請求，同時送出兩個對 alice 的申請，然後處理它們。",
    "Independent services each check their own view and see alice as free. A log partitioned by username puts both claims in one order.": "各自獨立的服務檢查自己的檢視，都看到 alice 可用。以使用者名稱分區的日誌，則把兩個申請放進同一個順序。",
    "Claim 1": "申請 1",
    "Claim 2": "申請 2",
    "Outcome": "結果",
    "Each service checks its own copy": "每個服務檢查自己的副本",
    "Partition the log by username": "依使用者名稱為日誌分區",
    "Send both claims": "送出兩個申請",
    "Process": "處理",
    "Both claims go to the same partition.": "兩個申請都到同一個分區。",
    "Both claims are in flight.": "兩個申請都在途中。",
    "The second claim saw the first and was rejected.": "第二個申請看到了第一個，因此遭到拒絕。",
    "No shared order for the two claims.": "兩個申請沒有共同的順序。",
    "Both succeeded: the uniqueness rule broke.": "兩者都成功：唯一性規則被破壞了。",
    "A late event after the window closed": "視窗關閉之後才到的事件",
    "A stream counts 10 events live, then 2 late ones arrive. Choose whether a batch job corrects the count.": "串流即時計算了 10 個事件，之後又有 2 個遲到。選擇是否用批次工作修正計數。",
    "The stream closed its window and drops late events. A nightly batch recomputes from the full log and replaces the served value.": "串流已關閉視窗並丟棄遲到事件。每晚的批次從完整的日誌重新計算，並取代對外提供的值。",
    "Stream layer": "串流層",
    "Batch layer": "批次層",
    "Served total": "對外提供的總數",
    "Stream only": "只有串流",
    "Stream plus nightly batch": "串流加上每晚的批次",
    "10 events arrive live": "10 個事件即時到達",
    "2 late events arrive": "2 個遲到事件到達",
    "The night passes": "過了一夜",
    "A batch job can recompute from the full log.": "批次工作可以從完整的日誌重新計算。",
    "The stream shows 10.": "串流顯示 10。",
    "The window already closed: the stream ignores them, though the log keeps them.": "視窗已經關閉：串流忽略它們，但日誌仍然保留。",
    "The batch recounted from the log: 12. The served value was corrected.": "批次從日誌重新計數：12。對外提供的值已修正。",
    "The stream is the only computation.": "串流是唯一的計算。",
    "Nothing recomputes: the dashboard stays at 10 although 12 events happened.": "沒有任何東西重新計算：儀表板停在 10，雖然實際發生了 12 個事件。",
    "Crash between the effect and acknowledgement": "在效果和確認之間當機",
    "Apply event #9, crash before acknowledgement, and redeliver it.": "套用事件 #9，在確認之前當機，然後重新傳遞。",
    "At-least-once delivery. With deduplication, event ID and counter effect commit in one durable sink transaction; acknowledgements are separate.": "至少一次傳遞。有去重時，事件 ID 和計數器的效果在目的地的同一筆持久交易中提交；確認則是另一回事。",
    "Broker": "訊息代理",
    "Consumer": "消費者",
    "Durable sink": "持久的目的地",
    "Apply every delivery": "每次傳遞都套用",
    "Atomic event-ID deduplication": "以事件 ID 原子去重",
    "Deliver #9 and commit effect": "傳遞 #9 並提交效果",
    "Crash before ack": "在確認之前當機",
    "Restart and redeliver #9": "重新啟動並重新傳遞 #9",
    "Effect and event ID will commit together in the sink.": "效果和事件 ID 會在目的地一起提交。",
    "The effect committed. The broker has not received an acknowledgement.": "效果已提交，但訊息代理還沒收到確認。",
    "The broker still considers #9 unacknowledged. Sink state survives the consumer crash.": "訊息代理仍認為 #9 未確認。消費者當機後，目的地的狀態仍然存在。",
    "The durable seen-ID suppresses the second effect, then the consumer acknowledges.": "持久保存的已見 ID 擋下第二次效果，然後消費者才確認。",
    "Every delivery increments the sink counter.": "每次傳遞都會讓目的地的計數器增加。",
    "The redelivery increments again. Acknowledging later cannot undo the duplicate effect.": "重新傳遞讓計數器再次增加。之後再確認，也無法撤銷重複的效果。",
    "A new consumer joins late": "新的消費者較晚加入",
    "Choose a queue or a log, publish three messages, let consumer 1 read them, then add consumer 2.": "選擇佇列或日誌，發布三則訊息，讓消費者 1 讀取，然後加入消費者 2。",
    "A queue deletes a message once it is acknowledged. A log retains it and each consumer tracks its own offset.": "佇列在訊息確認後就刪除它。日誌則會保留，每個消費者各自追蹤自己的位移。",
    "Broker": "訊息代理",
    "Consumer 1": "消費者 1",
    "Consumer 2": "消費者 2",
    "Message queue": "訊息佇列",
    "Log-based broker": "日誌式訊息代理",
    "Publish m1, m2, m3": "發布 m1、m2、m3",
    "Consumer 1 reads and acknowledges": "消費者 1 讀取並確認",
    "Consumer 2 starts from the beginning": "消費者 2 從頭開始",
    "Messages stay in the log until retention expires.": "訊息留在日誌中，直到保存期限到期。",
    "Three messages are stored.": "已儲存三則訊息。",
    "Consumer 1 processed all three.": "消費者 1 處理了全部三則。",
    "Consumer 2 replayed the history from offset 0.": "消費者 2 從位移 0 重播歷史。",
    "Acknowledged messages are removed.": "已確認的訊息會被移除。",
    "Consumer 2 got nothing: the messages were deleted after the first ack.": "消費者 2 什麼都沒收到：訊息在第一次確認後就刪除了。",
    "Create then delete, seen backwards": "先建立再刪除，卻看到相反的順序",
    "Send create(u1) and delete(u1) and choose how events are assigned to partitions.": "送出 create(u1) 和 delete(u1)，並選擇如何把事件指派給分區。",
    "A log keeps order only inside one partition. Round-robin spreads one entity over partitions; key-based routing keeps it in one.": "日誌只在單一分區內維持順序。輪流指派會把同一個實體分散到多個分區；依鍵路由則讓它留在同一個分區。",
    "Producer": "生產者",
    "Partitions": "分區",
    "Consumer sees": "消費者看到的",
    "Round-robin partitioning": "輪流指派分區",
    "Partition by user key": "依使用者鍵分區",
    "Send create then delete": "先送出 create，再送出 delete",
    "Consumer reads; partition 1 is faster": "消費者讀取；分區 1 較快",
    "All events of u1 go to the same partition.": "u1 的所有事件都到同一個分區。",
    "Both events are stored.": "兩個事件都已儲存。",
    "The order is preserved: the user ends deleted.": "順序得以維持：使用者最後是已刪除。",
    "Each event goes to the next partition.": "每個事件輪流到下一個分區。",
    "The consumer saw delete before create: the deleted user is resurrected downstream.": "消費者先看到 delete 才看到 create：已刪除的使用者在下游復活了。",
    "Retry a task without duplicating output": "重試任務而不重複輸出",
    "A task writes two output rows and crashes before completion acknowledgement. Choose its publication strategy.": "任務寫了兩筆輸出，在確認完成之前當機。選擇它的發布策略。",
    "Input is deterministic. The staged strategy atomically publishes one winning attempt manifest; direct append has no deduplication.": "輸入具有確定性。暫存的策略以原子方式發布一份獲勝嘗試的 manifest；直接附加則沒有去重。",
    "Task attempt": "任務嘗試",
    "Attempt staging": "嘗試的暫存區",
    "Published output": "已發布的輸出",
    "Append directly": "直接附加",
    "Stage then atomic publish": "先暫存，再原子地發布",
    "Write first attempt": "寫入第一次嘗試",
    "Crash before acknowledgement": "在確認之前當機",
    "Run attempt 2 and publish": "執行第二次嘗試並發布",
    "Attempt-local output is invisible until publication.": "在發布之前，看不到嘗試的本地輸出。",
    "Attempt 1 produced rows a and b, before completion was acknowledged.": "第一次嘗試在確認完成之前，產生了 a 和 b 兩筆。",
    "The scheduler sees no completed task and will retry.": "排程器沒有看到任務完成，所以會重試。",
    "One winning attempt manifest exposes a,b once; the orphaned attempt can be cleaned.": "獲勝嘗試的 manifest 只公開一次 a、b；可以清理被遺棄的嘗試。",
    "Each attempt appends to shared visible output.": "每次嘗試都附加到共用而可見的輸出。",
    "Direct append exposed a,b twice. Task retry alone does not make the sink exactly-once.": "直接附加讓 a、b 出現了兩次。只有任務重試，並不能讓目的地具有恰好一次的效果。",
    "Shrink the shuffle": "縮小 shuffle",
    "A mapper emits word counts. Choose whether it pre-aggregates locally before data crosses the network.": "Mapper 輸出單字的計數。選擇資料經過網路之前，是否先在本地彙總。",
    "One mapper sees a a a a b b. A combiner merges identical keys locally, which is safe because addition is associative.": "一個 mapper 看到 a a a a b b。Combiner 在本地合併相同的鍵；因為加法符合結合律，所以這樣做是安全的。",
    "Mapper output": "Mapper 的輸出",
    "Shuffle": "Shuffle",
    "Reducer result": "Reducer 的結果",
    "No combiner": "沒有 combiner",
    "Combine locally": "在本地合併",
    "Run the mapper": "執行 mapper",
    "Shuffle to the reducer": "Shuffle 到 reducer",
    "Reduce": "Reduce",
    "Equal keys are merged before sending.": "送出之前先合併相同的鍵。",
    "The mapper emitted six pairs.": "Mapper 輸出了六筆。",
    "2 pair(s) crossed the network.": "有 2 筆經過網路。",
    "Same answer either way; the combiner only saved network traffic.": "兩種方式的答案相同；combiner 只節省了網路流量。",
    "Every pair goes to the reducer.": "每一筆都送到 reducer。",
    "6 pair(s) crossed the network.": "有 6 筆經過網路。",
    "Rerun a job whose input moved": "輸入變動後重新執行工作",
    "A job crashes at the end of its first attempt. Meanwhile a new record arrives. Retry and compare.": "工作在第一次嘗試結束時當機，同時有新的紀錄到達。重試並比較。",
    "The first attempt counted 3 records. If the input is an immutable snapshot, a retry sees the same 3. If the file is edited in place, the retry may see 4.": "第一次嘗試計算出 3 筆紀錄。如果輸入是不可變的快照，重試也會看到同樣的 3 筆；如果檔案可以就地修改，重試可能看到 4 筆。",
    "Input": "輸入",
    "Attempts": "嘗試",
    "Output": "輸出",
    "Immutable snapshot": "不可變的快照",
    "File edited in place": "就地修改的檔案",
    "Attempt 1 counts, then crashes": "第一次嘗試計數後當機",
    "A new record is appended": "附加一筆新紀錄",
    "Retry": "重試",
    "The job reads whatever the file holds right now.": "工作讀取檔案當下的內容。",
    "Attempt 1 counted 3 but crashed before publishing.": "第一次嘗試算出 3，但在發布之前當機。",
    "The file now holds 4 records.": "檔案現在有 4 筆紀錄。",
    "The retry says 4 while attempt 1 said 3: the result depends on when you ran it.": "重試得到 4，第一次嘗試卻是 3：結果取決於何時執行。",
    "The job reads a fixed snapshot of the input.": "工作讀取輸入的固定快照。",
    "The new record goes to a new file; the snapshot is untouched.": "新的紀錄寫入新的檔案，快照不受影響。",
    "The retry produced exactly what attempt 1 would have: reruns are safe.": "重試得到的，正是第一次嘗試該有的結果：重新執行是安全的。",
    "A leader needs a majority": "領導者需要多數",
    "Partition a three-voter group, then decide which side receives the write.": "把三個投票者的群組分割，再決定哪一邊接收寫入。",
    "A simplified leader-based crash-fault model: a commit needs 2/3 durable acknowledgements in the current term; no membership changes or Byzantine faults.": "簡化的領導者式當機故障模型：提交需要目前 term 中 2/3 的持久確認；沒有成員變更，也沒有拜占庭故障。",
    "Voter A / old leader": "投票者 A／舊領導者",
    "Voter B": "投票者 B",
    "Voter C": "投票者 C",
    "Partition A | B,C": "分割 A | B,C",
    "Write to old leader A": "寫入舊領導者 A",
    "Elect B; write to B,C": "選出 B；寫入 B、C",
    "Heal network": "恢復網路",
    "A is isolated; B and C can communicate. A name or lease alone is not a majority.": "A 遭到隔離；B 和 C 可以通訊。只有名稱或租約，並不等於多數。",
    "B wins term 2 with C. Two durable copies form a majority, so this entry commits.": "B 和 C 一起贏得 term 2。兩份持久的副本形成多數，所以這個項目已提交。",
    "A accepts the higher term and catches up with the committed majority.": "A 接受較大的 term，並追上已提交的多數。",
    "A appended locally but has only 1/3 votes. No committed success can be returned.": "A 在本地附加了，但只有 1/3 的票，不能回應提交成功。",
    "B and C elect a new-term leader; A discards the minority-only tentative entry, which never committed.": "B 和 C 選出新 term 的領導者；A 丟棄只存在於少數、從未提交的暫定項目。",
    "Which write came later?": "哪次寫入比較晚？",
    "Node B writes after receiving node A message, but its wall clock runs 5 seconds behind. Pick the ordering rule.": "節點 B 在收到節點 A 的訊息之後寫入，但它的牆上時鐘慢了 5 秒。選擇排序規則。",
    "Wall-clock timestamps compare unsynchronized clocks. A Lamport counter on B becomes max(own, received) plus one, so a causal successor always gets a larger number.": "牆上時間戳記比較的是沒有同步的時鐘。B 的 Lamport 計數器會變成 max(自己的, 收到的) 再加一，所以因果上較晚的事件一定得到較大的數字。",
    "Write v1 on A": "在 A 寫入 v1",
    "Write v2 on B": "在 B 寫入 v2",
    "Winner": "贏家",
    "Last write wins by wall clock": "依牆上時鐘的 last write wins",
    "Order by Lamport counters": "依 Lamport 計數器排序",
    "A writes v1 and sends it to B": "A 寫入 v1 並送給 B",
    "B reads v1, then writes v2": "B 讀取 v1，再寫入 v2",
    "Resolve the conflict": "解決衝突",
    "The larger logical counter wins.": "較大的邏輯計數器勝出。",
    "v1 gets timestamp 1.": "v1 得到時間戳記 1。",
    "v2 gets timestamp 2, even though it happened after v1.": "v2 發生在 v1 之後，得到時間戳記 2。",
    "v2 wins: the causally later write survived.": "v2 勝出：因果上較晚的寫入存活。",
    "The larger timestamp wins.": "較大的時間戳記勝出。",
    "v1 gets timestamp 100.": "v1 得到時間戳記 100。",
    "v2 gets timestamp 95, even though it happened after v1.": "v2 得到時間戳記 95，即使它發生在 v1 之後。",
    "v1 wins: the causally later write v2 was silently discarded.": "v1 勝出：因果上較晚的寫入 v2 默默遭到丟棄。",
    "The lock holder disappears": "鎖的持有者消失了",
    "Client A takes a lock and crashes. Choose whether the lock is tied to a session.": "用戶端 A 取得鎖後當機。選擇鎖是否和連線階段綁定。",
    "An ephemeral lock disappears when its owner session times out. A plain key stays until someone deletes it.": "暫時的鎖會在擁有者的連線階段逾時後消失。一般的鍵則一直存在，直到有人刪除它。",
    "Client B": "用戶端 B",
    "Ephemeral lock with a session": "綁定連線階段的暫時鎖",
    "Plain lock key": "一般的鎖鍵",
    "A acquires the lock": "A 取得鎖",
    "A crashes; B tries to lock": "A 當機；B 嘗試取得鎖",
    "30 seconds pass": "經過 30 秒",
    "The lock stays until deleted.": "鎖一直存在，直到被刪除。",
    "A is working inside the critical section.": "A 正在臨界區內工作。",
    "B is refused: the service still lists A as the owner.": "B 遭到拒絕：服務仍把 A 列為擁有者。",
    "Nobody releases a plain key: B waits forever. The system is stuck.": "沒有人釋放一般的鍵：B 永遠等待，系統卡住了。",
    "The lock lives as long as the client session.": "鎖的壽命和用戶端的連線階段一樣長。",
    "A session expired, its lock vanished and B took over.": "A 的連線階段到期，它的鎖消失，由 B 接手。",
    "Timeout does not mean rollback": "逾時不代表復原",
    "Commit a payment, lose its reply, then choose the retry identity.": "提交一筆付款、遺失它的回應，再選擇重試時的識別碼。",
    "The durable payment store atomically deduplicates request IDs with the effect. Responses can be lost independently of commits.": "持久化的付款儲存庫，把請求 ID 的去重和作用放在同一個原子操作中。回應可能遺失，和是否提交無關。",
    "Client knowledge": "用戶端所知道的",
    "Network": "網路",
    "Payment store": "付款儲存庫",
    "Send payment request #42": "送出付款請求 #42",
    "Lose response; timeout": "遺失回應；逾時",
    "Retry with ID #42": "用 ID #42 重試",
    "Retry with new ID #43": "用新的 ID #43 重試",
    "The server committed one payment; the success response is in flight.": "伺服器提交了一筆付款；成功的回應正在途中。",
    "The client cannot distinguish a lost request from a lost reply. The server state did not roll back.": "用戶端分不出是請求遺失還是回應遺失。伺服器的狀態並沒有復原。",
    "A new identity looks like a new payment: the customer was charged twice.": "新的識別碼看起來就像新的付款：客戶被扣款兩次。",
    "The store found #42 and returned its original result without another charge.": "儲存庫找到 #42，傳回原本的結果，沒有再次扣款。",
    "A paused client wakes up with an old lock": "暫停的用戶端帶著舊的鎖醒來",
    "Client A takes a lease, freezes, loses it to B, then wakes up and writes. Decide whether storage checks tokens.": "用戶端 A 取得租約、停住、被 B 取代，然後醒來並寫入。決定儲存服務是否檢查權杖。",
    "Each lock grant carries a rising token. A client does not know its lease expired while paused. Storage with fencing rejects tokens lower than the highest it has seen.": "每次授予鎖都帶有遞增的權杖。用戶端不知道自己的租約在暫停期間到期。有圍欄的儲存服務，會拒絕比已見過最大值更小的權杖。",
    "Lock service": "鎖服務",
    "Client A": "用戶端 A",
    "Storage ignores tokens": "儲存服務忽略權杖",
    "Storage checks tokens": "儲存服務檢查權杖",
    "A acquires the lock (token 33)": "A 取得鎖（權杖 33）",
    "A freezes; B gets token 34 and writes": "A 停住；B 取得權杖 34 並寫入",
    "A wakes up and writes with token 33": "A 醒來，用權杖 33 寫入",
    "Writes with a stale token are refused.": "帶著過時權杖的寫入會遭到拒絕。",
    "A believes it is the holder.": "A 相信自己是持有者。",
    "The lease expired while A was paused. B wrote with token 34.": "租約在 A 暫停時到期。B 用權杖 34 寫入。",
    "Storage rejected token 33: B data is safe.": "儲存服務拒絕了權杖 33：B 的資料安全。",
    "Any write is accepted.": "任何寫入都會接受。",
    "Storage accepted the stale write and overwrote B: corruption.": "儲存服務接受了過時的寫入，蓋掉 B 的資料：資料損壞。",
    "Slow or dead?": "變慢還是死亡？",
    "Pick a failure-detection timeout, let the node stall for 3 seconds, then let it really crash.": "選擇故障偵測的逾時，讓節點停頓 3 秒，再讓它真的當機。",
    "The monitor cannot tell a stalled node from a dead one; it only sees silence. A short timeout reacts fast but misjudges stalls; a long one is accurate but slow.": "監控分不出停頓的節點和死亡的節點；它只看得到沉默。短的逾時反應快，但會誤判停頓；長的逾時準確，但很慢。",
    "Monitor": "監控",
    "Node": "節點",
    "Verdict": "判定",
    "Timeout 1 s": "逾時 1 秒",
    "Timeout 10 s": "逾時 10 秒",
    "Node stalls for 3 s (GC pause)": "節點停頓 3 秒（GC 暫停）",
    "Node really crashes": "節點真的當機",
    "Silence for 10 seconds means dead.": "沉默 10 秒就代表死亡。",
    "The monitor waited out the pause; nothing happened.": "監控等過了暫停；什麼都沒發生。",
    "Detected after 10 s: that is how long clients were failing.": "10 秒後才偵測到：用戶端就失敗了這麼久。",
    "Silence for 1 second means dead.": "沉默 1 秒就代表死亡。",
    "False alarm: failover starts for a node that was only paused, and it may wake up thinking it is the leader.": "誤報：對只是暫停的節點啟動容錯移轉，而它醒來時可能還以為自己是領導者。",
    "Detected after 1 s: that is how long clients were failing.": "1 秒後偵測到：用戶端就失敗了這麼久。",
    "Two buyers, one last seat": "兩位買家，最後一個座位",
    "Both buyers read remaining=1. Choose an unconditional insert or an atomic guarded reservation.": "兩位買家都讀到 remaining=1。選擇無條件新增，或帶有條件的原子預訂。",
    "The guarded transaction checks remaining > 0 and decrements it atomically. Blind inserts only check an earlier read; bookings are separate rows.": "帶有條件的交易會檢查 remaining > 0，並以原子方式扣減。直接新增則只依據先前的讀取；每筆預訂是不同的列。",
    "Buyer A": "買家 A",
    "Reservation store": "預訂儲存庫",
    "Buyer B": "買家 B",
    "Check then insert": "先檢查再新增",
    "Atomic conditional reservation": "帶條件的原子預訂",
    "Both read remaining": "兩者都讀取 remaining",
    "Reserve for A": "為 A 預訂",
    "Reserve for B": "為 B 預訂",
    "The database will enforce the invariant at reservation time.": "資料庫會在預訂時強制執行不變條件。",
    "Both snapshots show one available seat. Reads alone reserve nothing.": "兩份快照都顯示還有一個座位。只讀取並不會保留任何東西。",
    "A reserved the last seat. B still holds the old observation.": "A 訂到了最後一個座位。B 手上仍是舊的觀察結果。",
    "The atomic condition sees zero remaining and rejects B; one booking survives.": "原子條件看到 remaining 是零，拒絕了 B；只留下一筆預訂。",
    "The check is separate from the write; both clients can pass.": "檢查和寫入是分開的；兩個用戶端都能通過。",
    "B trusted its old read and inserted another booking. Two bookings now claim one seat.": "B 相信舊的讀取結果，又新增一筆預訂。現在兩筆預訂都要同一個座位。",
    "Read a transfer that never happened": "讀到從未發生的轉帳",
    "A transaction debits an account. Read it before it finishes, then roll it back.": "一筆交易從帳戶扣款。在它完成之前讀取帳戶，再把它復原。",
    "The account starts at 100. Read uncommitted shows in-flight writes; read committed shows only committed values.": "帳戶一開始是 100。讀取未提交會顯示進行中的寫入；讀取已提交只顯示已提交的值。",
    "Committed value": "已提交的值",
    "Transaction T1": "交易 T1",
    "Reader": "讀取者",
    "Read uncommitted": "讀取未提交",
    "Read committed": "讀取已提交",
    "T1 debits 50, not committed": "T1 扣款 50，尚未提交",
    "Read the account": "讀取帳戶",
    "Roll back T1": "復原 T1",
    "Readers see only committed values.": "讀取者只看得到已提交的值。",
    "T1 wrote 50 but has not committed.": "T1 寫入了 50，但還沒有提交。",
    "The reader saw 100.": "讀取者看到 100。",
    "Nothing the reader saw was undone; the balance is still 100.": "讀取者看到的內容沒有任何一項被復原；餘額仍是 100。",
    "Readers may see uncommitted changes.": "讀取者可能看到尚未提交的變更。",
    "The reader saw 50.": "讀取者看到 50。",
    "The reader acted on 50, a value that never existed: a dirty read.": "讀取者依據 50 採取行動，而這個值從未真正存在：這就是髒讀。",
    "The coordinator dies after prepare": "協調者在 prepare 之後當機",
    "Both participants vote yes, then the coordinator crashes. Decide whether it logged its decision first.": "兩個參與者都投下 yes，接著協調者當機。決定它是否先把決定寫入日誌。",
    "After voting yes a participant must wait for the coordinator: it cannot commit or abort alone. A durable decision log lets a restarted coordinator finish the job.": "投下 yes 之後，參與者必須等待協調者：它不能自行提交或中止。有持久化的決定日誌，重新啟動的協調者就能完成工作。",
    "Coordinator": "協調者",
    "Participant A": "參與者 A",
    "Participant B": "參與者 B",
    "Decision log is durable": "決定日誌已持久化",
    "Decision only in memory": "決定只在記憶體中",
    "Prepare: both vote yes": "Prepare：兩者都投下 yes",
    "Coordinator crashes": "協調者當機",
    "Restart the coordinator": "重新啟動協調者",
    "The decision lives only in RAM.": "決定只存在 RAM 中。",
    "Both hold locks and wait for the verdict.": "兩者都持有鎖，等待決定。",
    "The participants hear nothing. They are in doubt and keep their locks.": "參與者收不到任何消息。它們處於存疑狀態，並繼續持有鎖。",
    "The decision is gone. The prepared participants stay blocked until an operator intervenes.": "決定已經遺失。已 prepared 的參與者會一直阻塞，直到維運人員介入。",
    "The decision will be written to disk before it is sent.": "決定會先寫入磁碟，再送出。",
    "The log supplied the decision; both committed and released their locks.": "日誌提供了決定；兩者都已提交並釋放鎖。",
    "One popular key, three shards": "一個熱門的鍵，三個分片",
    "Eight increments target one key. Try adding an idle shard or splitting the counter into salted keys.": "八次遞增都打到同一個鍵。試試加入閒置的分片，或把計數器拆成加鹽的鍵。",
    "Each shard handles two increments per tick. Salted counter writes are spread evenly and require read-time aggregation; ordinary single-key writes are not.": "每個分片每個 tick 處理兩次遞增。加鹽的計數器寫入會平均分散，讀取時需要彙總；一般的單一鍵寫入則不會。",
    "Shard A": "分片 A",
    "Shard B": "分片 B",
    "Shard C": "分片 C",
    "Add an idle shard": "加入一個閒置的分片",
    "Salt a counter into 3 keys": "把計數器加鹽成 3 個鍵",
    "Send 8 increments": "送出 8 次遞增",
    "This changes the data model: three sub-counters must be summed on reads.": "這會改變資料模型：讀取時必須加總三個子計數器。",
    "Inspect the per-shard queues before service.": "處理之前，先看看各分片的佇列。",
    "After 1 ticks: 6 increments completed. Reads aggregate all sub-counters.": "經過 1 個 tick：完成 6 次遞增。讀取要彙總所有子計數器。",
    "After 2 ticks: 8 increments completed. Reads aggregate all sub-counters.": "經過 2 個 tick：完成 8 次遞增。讀取要彙總所有子計數器。",
    "Hashing still routes one key to one owner; adding a shard alone does not split this key.": "雜湊仍把一個鍵送到一個擁有者；只加入分片，並不會拆開這個鍵。",
    "After 1 ticks: 2 increments completed. Other shards cannot help this single key.": "經過 1 個 tick：完成 2 次遞增。其他分片幫不了這個單一的鍵。",
    "After 2 ticks: 4 increments completed. Other shards cannot help this single key.": "經過 2 個 tick：完成 4 次遞增。其他分片幫不了這個單一的鍵。",
    "After 3 ticks: 6 increments completed. Other shards cannot help this single key.": "經過 3 個 tick：完成 6 次遞增。其他分片幫不了這個單一的鍵。",
    "After 4 ticks: 8 increments completed. Other shards cannot help this single key.": "經過 4 個 tick：完成 8 次遞增。其他分片幫不了這個單一的鍵。",
    "Add a fourth node": "加入第四個節點",
    "Twelve keys live on three nodes. Choose how keys map to nodes, then add a node.": "十二個鍵分布在三個節點上。選擇鍵如何對應到節點，再加入一個節點。",
    "Keys 0..11. Mod-N uses key mod node-count. Fixed partitions keep 12 partitions and move whole partitions to the new node.": "鍵 0..11。Mod N 用鍵除以節點數的餘數。固定分區則維持 12 個分區，並把整個分區搬到新節點。",
    "Before": "之前",
    "After": "之後",
    "Data moved": "搬移的資料",
    "node = key mod N": "節點 = 鍵 mod N",
    "Fixed partitions": "固定分區",
    "Add node 4": "加入節點 4",
    "Partitions are assigned to nodes; the key to partition map never changes.": "分區指派給節點；「鍵到分區」的對應表從不改變。",
    "3 of 12 keys moved.": "12 個鍵中搬移了 3 個。",
    "The node count is part of every key location.": "節點數是每個鍵位置的一部分。",
    "9 of 12 keys moved.": "12 個鍵中搬移了 9 個。",
    "Search by color across shards": "跨分片依顏色搜尋",
    "Choose a local or a global secondary index, write a red item, then search for red items.": "選擇本地或全域的次級索引，寫入一件紅色商品，再搜尋紅色商品。",
    "Three shards. A local index covers only its own shard, so a search must ask every shard. A global index is partitioned by term and lives on another shard, so one search asks one place but each write touches two shards.": "三個分片。本地索引只涵蓋自己的分片，所以搜尋必須詢問每個分片。全域索引依詞分區，位於另一個分片上，所以搜尋只要問一個地方，但每次寫入會碰到兩個分片。",
    "Shard 1": "分片 1",
    "Shard 2": "分片 2",
    "Shard 3": "分片 3",
    "Local index per shard": "每個分片的本地索引",
    "Global index by term": "依詞的全域索引",
    "Write a red item on shard 1": "在分片 1 寫入一件紅色商品",
    "Search for red items": "搜尋紅色商品",
    "The term red is owned by shard 3.": "red 這個詞屬於分片 3。",
    "The write touched 2 shard(s).": "這次寫入碰到 2 個分片。",
    "The search contacted 1 shard(s).": "這次搜尋聯繫了 1 個分片。",
    "Each shard indexes only its own rows.": "每個分片只為自己的列建立索引。",
    "The write touched 1 shard(s).": "這次寫入碰到 1 個分片。",
    "The search contacted 3 shard(s): one slow shard slows the whole search.": "這次搜尋聯繫了 3 個分片：一個緩慢的分片就會拖慢整個搜尋。",
    "Read your own profile update": "讀取自己剛更新的個人檔案",
    "Write a new profile value, hold replication, and choose where the read goes.": "寫入新的個人檔案值，扣住複寫，再選擇讀取要去哪裡。",
    "Single leader, one asynchronous follower, no failover. A leader read sees its committed write; a delayed follower can return the previous value.": "單一領導者，一個非同步追隨者，沒有容錯移轉。從領導者讀取會看到它已提交的寫入；延遲的追隨者可能回傳先前的值。",
    "Client": "用戶端",
    "Leader": "領導者",
    "Follower": "追隨者",
    "Write profile v1": "寫入個人檔案 v1",
    "Hold replication message": "扣住複寫訊息",
    "Read follower": "從追隨者讀取",
    "Read leader": "從領導者讀取",
    "Deliver delayed message": "投遞延遲的訊息",
    "Leader committed v1. The replication message is still in flight.": "領導者已提交 v1。複寫訊息仍在途中。",
    "The write succeeded, while the follower remains at v0. Choose a read route.": "寫入成功，追隨者卻仍在 v0。請選擇讀取路線。",
    "Leader returned v1. Routing this session to the leader supplies read-your-writes in this model.": "領導者回傳 v1。在這個模型中，把這個工作階段導向領導者，就能讀取自己的寫入。",
    "The follower caught up. A later read can be fresh even though the earlier read was stale.": "追隨者跟上了。雖然先前的讀取過時，之後的讀取可以是新的。",
    "Follower returned v0; the client observed stale data.": "追隨者回傳 v0；用戶端看到了過時的資料。",
    "The leader dies after acknowledging a write": "領導者確認寫入後就掛掉",
    "Choose async or synchronous replication, acknowledge a write, kill the leader and promote the follower.": "選擇非同步或同步複寫，確認一次寫入，終止領導者，再提升追隨者。",
    "One leader and one follower, manual promotion, no third node. Synchronous means the follower stores the write before the client is acknowledged.": "一個領導者和一個追隨者，手動提升，沒有第三個節點。同步是指追隨者先儲存寫入，才向用戶端確認。",
    "Old leader": "舊領導者",
    "Follower": "追隨者",
    "Client": "用戶端",
    "Asynchronous replication": "非同步複寫",
    "Synchronous replication": "同步複寫",
    "Write v1 and acknowledge": "寫入 v1 並確認",
    "Kill the leader": "終止領導者",
    "Promote the follower": "提升追隨者",
    "Old leader rejoins": "舊領導者重新加入",
    "The leader waits for the follower before acknowledging.": "領導者等待追隨者之後才確認。",
    "The client was acknowledged after both copies stored v1.": "兩份副本都儲存 v1 之後，才向用戶端確認。",
    "The leader is gone. Its unreplicated bytes are unreachable.": "領導者不見了。它尚未複寫的位元組無法取得。",
    "The new leader serves v1. The acknowledged write is present.": "新領導者提供 v1。已確認的寫入還在。",
    "The old leader rejoins as a follower; nothing was lost.": "舊領導者以追隨者身分重新加入；沒有遺失任何東西。",
    "The leader acknowledges before the follower has the write.": "領導者在追隨者收到寫入之前就確認。",
    "The client was acknowledged. Only the leader has v1; the message is still in flight.": "已向用戶端確認。只有領導者有 v1；訊息仍在途中。",
    "The new leader serves v0. The acknowledged write is missing from the new leader.": "新領導者提供 v0。已確認的寫入不在新領導者上。",
    "The old leader must discard v1: an acknowledged write was lost in failover.": "舊領導者必須丟棄 v1：已確認的寫入在容錯移轉中遺失了。",
    "Two reads, time goes backwards": "讀兩次，時間倒流",
    "Choose how reads are routed, then read the same profile twice while one follower lags.": "選擇讀取的路由方式，再於一個追隨者落後時，讀取同一份個人檔案兩次。",
    "Follower A has v1 and follower B is still at v0. The first read lands on A. Random routing may send the second read to B; sticky routing pins the session to A.": "追隨者 A 有 v1，追隨者 B 仍在 v0。第一次讀取落在 A。隨機路由可能把第二次讀取送到 B；黏著路由則把工作階段固定在 A。",
    "Follower A": "追隨者 A",
    "Follower B": "追隨者 B",
    "Client observations": "用戶端的觀察",
    "Random replica per read": "每次讀取隨機選複本",
    "Pin session to one replica": "工作階段固定在一個複本",
    "First read": "第一次讀取",
    "Second read": "第二次讀取",
    "Follower B catches up": "追隨者 B 跟上",
    "All reads in this session go to the same follower.": "這個工作階段的所有讀取都到同一個追隨者。",
    "Read 1 hit follower A and returned v1.": "第 1 次讀取到達追隨者 A，回傳 v1。",
    "The client saw v1 twice; it never went back in time.": "用戶端兩次都看到 v1；時間從未倒流。",
    "B is current now, but the earlier observation order is unchanged.": "B 現在是最新的，但先前的觀察順序不會改變。",
    "Each read may reach a different follower.": "每次讀取可能到達不同的追隨者。",
    "The client saw v1, then v0: its own timeline moved backwards.": "用戶端先看到 v1，再看到 v0：它自己的時間軸倒退了。",
    "Do the write and read quorums overlap?": "寫入和讀取的法定人數有重疊嗎？",
    "Three replicas, one write. Choose how many acknowledgements the write and the read wait for.": "三個複本，一次寫入。選擇寫入和讀取各要等待幾個確認。",
    "n=3. The write reaches replicas 1..w. The read contacts the last r replicas, the worst case. If w+r>n, at least one contacted replica has the write.": "n=3。寫入到達複本 1..w。讀取聯繫最後 r 個複本，也就是最糟的情況。如果 w+r>n，至少有一個被聯繫的複本擁有這次寫入。",
    "Replica 1": "複本 1",
    "Replica 2": "複本 2",
    "Replica 3": "複本 3",
    "Write waits for 1 ack (w=1)": "寫入等待 1 個確認（w=1）",
    "Write waits for 2 acks (w=2)": "寫入等待 2 個確認（w=2）",
    "Read asks 1 replica (r=1)": "讀取詢問 1 個複本（r=1）",
    "Read asks 2 replicas (r=2)": "讀取詢問 2 個複本（r=2）",
    "Write v1": "寫入 v1",
    "Read (worst-case replicas)": "讀取（最糟情況的複本）",
    "The write succeeds once two replicas store it.": "兩個複本儲存之後，寫入就成功。",
    "The read compares two answers and keeps the newest.": "讀取比較兩個回答，保留最新的。",
    "v1 is stored on 2 replica(s). The rest have not seen it yet.": "v1 已儲存在 2 個複本。其餘的還沒看到。",
    "w+r=4>3: the read overlapped a replica holding v1.": "w+r=4>3：讀取和擁有 v1 的複本重疊。",
    "The read returns the first answer it gets.": "讀取回傳它得到的第一個回答。",
    "w+r=3≤3: the read missed every replica holding v1 and returned stale v0.": "w+r=3≤3：讀取錯過了每個擁有 v1 的複本，回傳過時的 v0。",
    "The write succeeds once one replica stores it.": "一個複本儲存之後，寫入就成功。",
    "v1 is stored on 1 replica(s). The rest have not seen it yet.": "v1 已儲存在 1 個複本。其餘的還沒看到。",
    "w+r=2≤3: the read missed every replica holding v1 and returned stale v0.": "w+r=2≤3：讀取錯過了每個擁有 v1 的複本，回傳過時的 v0。",
    "An old service edits a new record": "舊服務編輯新紀錄",
    "A v2 record contains a locale field unknown to v1. Pass it through an old reader and back to v2.": "一筆 v2 紀錄包含 v1 不認識的 locale 欄位。讓它經過舊的讀取者，再回到 v2。",
    "Tagged fields have stable identifiers. This is a read-modify-write round trip; unknown-field retention depends on the codec and application.": "帶標籤的欄位有穩定的識別碼。這是一次「讀取—修改—寫入」的來回；未知欄位能否保留，取決於編解碼器和應用程式。",
    "v2 writer": "v2 寫入者",
    "v1 intermediary": "v1 中介",
    "v2 reader": "v2 讀取者",
    "Preserve unknown fields": "保留未知欄位",
    "Rebuild known fields only": "只重建已知欄位",
    "Decode with v1": "用 v1 解碼",
    "Edit name and re-encode": "編輯 name 並重新編碼",
    "Decode with v2": "用 v2 解碼",
    "Reconstructing only known fields may discard new information.": "只重建已知欄位，可能會丟棄新資訊。",
    "v1 understands name, but not locale.": "v1 理解 name，但不理解 locale。",
    "The old service changed name without understanding locale.": "舊服務更改了 name，卻不理解 locale。",
    "locale disappeared in the round trip. Parsing successfully did not preserve information.": "locale 在來回過程中消失了。解析成功，並沒有保住資訊。",
    "The old intermediary retains unknown tagged fields.": "舊的中介保留了未知的帶標籤欄位。",
    "The new reader recovered locale=fa; the unknown field survived.": "新的讀取者取回 locale=fa；未知欄位保住了。",
    "Add a field during a rolling upgrade": "在滾動升級期間新增欄位",
    "The new reader is deployed before old records are rewritten. Choose how the new field is declared.": "在舊紀錄重寫之前，就先部署新的讀取者。請選擇新欄位如何宣告。",
    "Old stored records have no tier field. A required field makes the new reader reject them; an optional field with a default keeps them readable.": "儲存的舊紀錄沒有 tier 欄位。必要欄位會讓新的讀取者拒絕它們；帶有預設值的選用欄位則讓它們維持可讀。",
    "Old record (v1)": "舊紀錄（v1）",
    "New schema (v2)": "新綱要（v2）",
    "Read result": "讀取結果",
    "tier is required": "tier 是必要欄位",
    "tier is optional, default basic": "tier 是選用欄位，預設 basic",
    "Read the old record": "讀取舊紀錄",
    "A missing tier becomes basic.": "缺少的 tier 會變成 basic。",
    "Decoding worked: old data and new code coexist during the upgrade.": "解碼成功：升級期間，舊資料和新程式碼可以共存。",
    "Readers must find tier in every record.": "讀取者必須在每筆紀錄中找到 tier。",
    "Decoding failed: every old record is now unreadable until it is rewritten.": "解碼失敗：每筆舊紀錄在重寫之前都無法讀取。",
    "Rename a field with old readers still running": "舊的讀取者仍在執行時改欄位名稱",
    "Choose how fields are identified on the wire, rename name to full_name, then read with an old service.": "選擇傳輸格式如何辨識欄位，把 name 改成 full_name，再用舊服務讀取。",
    "By-name encodings carry the field name. Tag-based encodings carry a number, so the name in the schema can change without changing the bytes.": "依名稱的編碼會攜帶欄位名稱。依標籤的編碼攜帶編號，所以更改綱要中的名稱，不會改變位元組。",
    "New writer": "新的寫入者",
    "On the wire": "傳輸內容",
    "Old reader result": "舊讀取者的結果",
    "Fields identified by name": "依名稱辨識欄位",
    "Fields identified by tag number": "依標籤編號辨識欄位",
    "Rename name → full_name": "改名 name → full_name",
    "Old service reads the record": "舊服務讀取紀錄",
    "Bytes contain tag 1; the name lives only in the schema.": "位元組包含標籤 1；名稱只存在於綱要中。",
    "The wire is unchanged: tag 1 still means the same field.": "傳輸內容沒有改變：標籤 1 仍代表同一個欄位。",
    "The old reader still finds its field by number.": "舊的讀取者仍能依編號找到它的欄位。",
    "Bytes contain the field name.": "位元組包含欄位名稱。",
    "The wire now says full_name.": "傳輸內容現在寫的是 full_name。",
    "The old reader looks for name and finds nothing.": "舊的讀取者尋找 name，卻什麼都沒找到。",
    "What survives a crash?": "當機後還剩下什麼？",
    "Write x=7 into memory, crash before flushing the table, and recover.": "把 x=7 寫入記憶體，在刷寫資料表之前當機，然後復原。",
    "Acknowledged WAL records are fsynced to durable storage. A crash loses RAM; it does not corrupt the durable log or table.": "已確認的 WAL 紀錄都已 fsync 到持久儲存。當機會失去 RAM，但不會損壞持久的日誌或資料表。",
    "Memtable (RAM)": "Memtable（RAM）",
    "Durable WAL": "持久的 WAL",
    "SSTable (disk)": "SSTable（磁碟）",
    "Enable durable WAL": "啟用持久的 WAL",
    "Acknowledge RAM only": "只在 RAM 確認",
    "Write x=7": "寫入 x=7",
    "Crash before flush": "在刷寫前當機",
    "Replay WAL": "重播 WAL",
    "Flush recovered table": "刷寫復原的資料表",
    "RAM-only acknowledgement can lose this write after a crash.": "只在 RAM 確認，當機後可能失去這次寫入。",
    "Write acknowledged; the SSTable has not been flushed.": "寫入已確認；SSTable 尚未刷寫。",
    "Volatile memory vanished. Inspect the durable bytes.": "揮發性記憶體消失了。請檢查持久的位元組。",
    "There is no durable record to replay: the acknowledged write is lost.": "沒有持久的紀錄可以重播：已確認的寫入遺失了。",
    "The current memtable was flushed. Recovery cannot invent missing data.": "目前的 memtable 已刷寫。復原無法憑空生出遺失的資料。",
    "A log record must become durable before acknowledgement.": "日誌紀錄必須先持久化，才能確認。",
    "Replay restored x=7 from the durable WAL.": "重播從持久的 WAL 還原了 x=7。",
    "Find the latest value of a key": "找出某個鍵的最新值",
    "Append four writes to a log, then read key k with and without an index.": "把四次寫入附加到日誌，然後分別在有索引和沒有索引時讀取鍵 k。",
    "A log only appends, so a key may appear many times and the last entry wins. A hash index keeps the offset of the latest entry for each key.": "日誌只能附加，所以一個鍵可能出現很多次，以最後一筆為準。雜湊索引保存每個鍵最新一筆的位移。",
    "Append-only log": "只能附加的日誌",
    "Hash index": "雜湊索引",
    "Lookup of k": "查找 k",
    "No index": "沒有索引",
    "Keep a hash index": "維護雜湊索引",
    "Write k=1, k=2, j=9, k=3": "寫入 k=1、k=2、j=9、k=3",
    "Get k": "取得 k",
    "Every write also updates an in-memory key to offset map.": "每次寫入也會更新記憶體中「鍵到位移」的對應表。",
    "The log holds four records; k appears three times.": "日誌有四筆紀錄；k 出現三次。",
    "Found k=3 after reading 1 record(s). The newest entry wins either way.": "讀取 1 筆紀錄後找到 k=3。無論哪種方式，都以最新一筆為準。",
    "Reads must scan the log.": "讀取必須掃描日誌。",
    "Found k=3 after reading 4 record(s). The newest entry wins either way.": "讀取 4 筆紀錄後找到 k=3。無論哪種方式，都以最新一筆為準。",
    "A page split meets a crash": "分頁分裂時遇上當機",
    "Insert key 25 into a full page, crash halfway through the split, and recover with or without a WAL.": "把鍵 25 插入已滿的分頁，在分裂途中當機，然後在有或沒有 WAL 的情況下復原。",
    "The page holds 3 keys. A split writes two leaf pages and then updates the parent. Without a log, a crash between them leaves one page unreachable.": "分頁可放 3 個鍵。分裂會寫入兩個葉分頁，再更新父節點。沒有日誌時，如果在兩者之間當機，就會有一個分頁無法到達。",
    "Leaf pages": "葉分頁",
    "Parent page": "父分頁",
    "Lookup of 25": "查找 25",
    "Write-ahead log on": "啟用預寫日誌",
    "No log": "沒有日誌",
    "Insert 25 (split the page)": "插入 25（分裂分頁）",
    "Crash before the parent is updated": "在更新父節點前當機",
    "Restart and look up 25": "重新啟動並查找 25",
    "Pages are overwritten in place.": "分頁在原地覆寫。",
    "Both leaves are written; the parent has not been updated yet.": "兩個葉節點都已寫入；父節點尚未更新。",
    "The process stopped mid-split.": "程序在分裂途中停止。",
    "The parent never learned about the new page: key 25 is unreachable, the tree is corrupt.": "父節點從不知道有新分頁：鍵 25 無法到達，樹已損壞。",
    "Intended page changes are logged first.": "預定的分頁變更會先寫入日誌。",
    "The log was replayed, the parent now points to the new page and 25 is found.": "日誌已重播，父節點現在指向新分頁，並找到了 25。",
    "Rename once, or update every copy?": "改名一次，還是更新每份副本？",
    "An author name appears on two posts. Choose normalized references or embedded copies, then rename.": "一位作者的名字出現在兩則貼文上。選擇正規化的引用或內嵌的副本，然後改名。",
    "The join reads the current author row. Embedded documents are separate writes; no automatic fan-out or transaction is assumed.": "聯結會讀取目前的作者列。內嵌的文件是各自獨立的寫入；這裡不假設有自動扇出或交易。",
    "Author row": "作者列",
    "Post A": "貼文 A",
    "Post B": "貼文 B",
    "Reference author ID": "引用作者 ID",
    "Embed author name": "內嵌作者名字",
    "Rename to Sara": "改名為 Sara",
    "Read post B": "讀取貼文 B",
    "Propagate to post B": "傳播到貼文 B",
    "Each post stores its own author-name copy.": "每則貼文都存有自己的作者名字副本。",
    "The author and post A changed; post B still has the old copy.": "作者和貼文 A 已改變；貼文 B 仍是舊副本。",
    "Post B shows Mina. Duplication requires explicit propagation; locality trades off update work.": "貼文 B 顯示 Mina。重複的資料需要明確傳播；區域性是用更新工作換來的。",
    "The second copy is repaired by an additional write.": "再多一次寫入，就修正了第二份副本。",
    "Both posts reference author #7.": "兩則貼文都引用作者 #7。",
    "A join resolves both references to the updated row.": "聯結會把兩個引用都解析到更新後的列。",
    "Post B shows Sara. One authoritative name, with a join at read time.": "貼文 B 顯示 Sara。只有一個權威名字，讀取時再聯結。",
    "Fix a wrong fee after the fact": "事後修正錯誤的費用",
    "Store the account as a balance or as events, charge a fee by mistake, then correct the rule.": "把帳戶存成餘額或事件，誤收一筆費用，然後修正規則。",
    "Events are append-only facts and the balance is derived by replay. A stored balance keeps only the latest result.": "事件是只能附加的事實，餘額由重播推導出來。只存餘額，就只留下最新結果。",
    "Stored history": "儲存的歷史",
    "Current balance": "目前餘額",
    "After the fix": "修正之後",
    "Store only the balance": "只存餘額",
    "Store events": "儲存事件",
    "Deposit 100, then a buggy fee of 30": "存入 100，接著因程式錯誤收取 30 費用",
    "Correct the rule and recompute": "修正規則並重新計算",
    "Each change is appended as a fact.": "每次變更都附加為一個事實。",
    "The balance is 70. The fee rule was wrong: it should have been 0.": "餘額是 70。費用規則錯了：應該是 0。",
    "Replaying the facts with the fixed rule gives 100.": "用修正後的規則重播這些事實，得到 100。",
    "Each change overwrites the number.": "每次變更都覆寫這個數字。",
    "Only 70 remains. Without the history you cannot tell what the right value was.": "只剩下 70。沒有歷史，就無法得知正確的值是多少。",
    "Friends of friends of friends": "朋友的朋友的朋友",
    "Choose join tables or a graph model, then ask for connections two hops away and then any number of hops.": "選擇聯結資料表或圖模型，然後查詢兩跳之外的連結，再查詢任意跳數。",
    "A fixed hop count in SQL is a fixed number of joins. An unknown number of hops needs a recursive query; a graph engine has a native variable-length pattern.": "在 SQL 中，固定跳數就是固定次數的聯結。跳數未知時需要遞迴查詢；圖引擎則有原生的可變長度模式。",
    "Question": "問題",
    "Storage": "儲存方式",
    "Query shape": "查詢形狀",
    "Relational join table": "關聯式聯結資料表",
    "Graph model": "圖模型",
    "Exactly 2 hops away": "剛好 2 跳",
    "Any number of hops": "任意跳數",
    "People are vertices and friendships are edges.": "人是頂點，朋友關係是邊。",
    "A fixed depth is easy in both.": "深度固定時，兩者都很容易。",
    "The pattern simply states variable length.": "模式直接寫明長度可變。",
    "Friendships are rows in a join table.": "朋友關係是聯結資料表中的列。",
    "The depth is unknown, so the query must be recursive: it can no longer be a fixed set of joins.": "深度未知，所以查詢必須遞迴：不能再是固定次數的聯結。",
    "A burst meets a fixed service rate": "當流量暴增遇上固定的處理速率",
    "Six requests arrive together. Choose the worker count, then advance service ticks.": "六個請求同時抵達。選擇 worker 數量，再逐一推進服務節拍。",
    "Each worker completes one request per illustrative tick. FIFO, identical work, no networking or coordination cost.": "每個 worker 在每個示意節拍完成一個請求。先進先出、工作完全相同，不計網路或協調成本。",
    "Arrivals": "抵達的請求",
    "FIFO queue": "FIFO 佇列",
    "Workers / completed": "Worker／已完成",
    "1 worker": "1 個 worker",
    "3 workers": "3 個 worker",
    "Send 6 requests": "送出 6 個請求",
    "Serve one tick": "服務一個節拍",
    "Three completions per tick, with three times the worker allocation.": "每個節拍完成三個，worker 配置也是三倍。",
    "All six arrived before any service tick; the queue is visible.": "六個請求都在第一個服務節拍之前抵達，佇列清楚可見。",
    "3 completed; 3 waiting. Tail completion needs 2 ticks in this model.": "已完成 3 個，等待 3 個。在這個模型中，尾端需要 2 個節拍才能完成。",
    "3 completed; 0 waiting. Tail completion needs 2 ticks in this model.": "已完成 3 個，等待 0 個。在這個模型中，尾端需要 2 個節拍才能完成。",
    "One completion per tick. Send the burst.": "每個節拍完成一個。送出這批請求吧。",
    "1 completed; 5 waiting. Tail completion needs 6 ticks in this model.": "已完成 1 個，等待 5 個。在這個模型中，尾端需要 6 個節拍才能完成。",
    "1 completed; 4 waiting. Tail completion needs 6 ticks in this model.": "已完成 1 個，等待 4 個。在這個模型中，尾端需要 6 個節拍才能完成。",
    "1 completed; 3 waiting. Tail completion needs 6 ticks in this model.": "已完成 1 個，等待 3 個。在這個模型中，尾端需要 6 個節拍才能完成。",
    "1 completed; 2 waiting. Tail completion needs 6 ticks in this model.": "已完成 1 個，等待 2 個。在這個模型中，尾端需要 6 個節拍才能完成。",
    "1 completed; 1 waiting. Tail completion needs 6 ticks in this model.": "已完成 1 個，等待 1 個。在這個模型中，尾端需要 6 個節拍才能完成。",
    "1 completed; 0 waiting. Tail completion needs 6 ticks in this model.": "已完成 1 個，等待 0 個。在這個模型中，尾端需要 6 個節拍才能完成。",
    "One post, many followers": "一則貼文，許多追蹤者",
    "Choose when the timeline is assembled, publish a post, open a timeline, then grow the audience.": "選擇何時組合時間軸，發布一則貼文，打開一份時間軸，再讓追蹤者變多。",
    "Fan-out on write copies the post into each follower timeline. Fan-out on read stores it once and merges at read time. Costs are counted in operations, not milliseconds.": "寫入時扇出會把貼文複製到每位追蹤者的時間軸；讀取時扇出只存一次，讀取時才合併。成本以操作次數計算，不是毫秒。",
    "Followers": "追蹤者",
    "Write path": "寫入路徑",
    "Read path": "讀取路徑",
    "Fan out on write": "寫入時扇出",
    "Merge on read": "讀取時合併",
    "Publish a post": "發布一則貼文",
    "Open one timeline": "打開一份時間軸",
    "Account grows to 1000 followers": "帳號成長到 1000 位追蹤者",
    "A post is stored once; timelines are merged when opened.": "貼文只存一次；打開時間軸時才合併。",
    "The post cost 1 write(s).": "這則貼文花了 1 次寫入。",
    "Opening a timeline cost 3 lookup(s).": "打開一份時間軸花了 3 次查找。",
    "Writes stayed cheap; every timeline open now merges 1000 sources.": "寫入仍然便宜；現在每次打開時間軸都要合併 1000 個來源。",
    "Each post will be copied to every follower timeline.": "每則貼文都會複製到每位追蹤者的時間軸。",
    "The post cost 3 write(s).": "這則貼文花了 3 次寫入。",
    "Opening a timeline cost 1 lookup(s).": "打開一份時間軸花了 1 次查找。",
    "One post now costs 1000 writes; reads stayed cheap.": "現在一則貼文要花 1000 次寫入；讀取仍然便宜。",
    "The average hides the slow user": "平均值藏住了慢的使用者",
    "Ten requests: nine take 100 ms and one takes 1000 ms. Pick the metric you alert on.": "十個請求：九個花 100 ms，一個花 1000 ms。選擇你要用哪個指標告警。",
    "Mean = 190 ms; the 99th percentile (nearest rank) = 1000 ms. The alert threshold is 500 ms.": "平均值 = 190 ms；第 99 百分位數（最近序位法）= 1000 ms。告警門檻是 500 ms。",
    "Requests": "請求",
    "Metric": "指標",
    "Alert": "告警",
    "Alert on the mean": "依平均值告警",
    "Alert on p99": "依 p99 告警",
    "Measure the ten requests": "測量這十個請求",
    "Check the 500 ms threshold": "檢查 500 ms 門檻",
    "We watch the slowest 1%.": "我們觀察最慢的 1%。",
    "The p99 is 1000 ms.": "p99 是 1000 ms。",
    "Alert fires: someone waited a full second.": "觸發告警：有人等了整整一秒。",
    "We watch the average latency.": "我們觀察平均延遲。",
    "The mean is 190 ms.": "平均值是 190 ms。",
    "No alert, yet one user waited ten times longer than the rest.": "沒有告警，但有一位使用者等的時間是其他人的十倍。",
    "A report meets checkout": "當報表遇上結帳",
    "Decide where the heavy sales report runs, start it, then place an order.": "決定繁重的銷售報表要在哪裡執行，啟動它，然後下一筆訂單。",
    "The report scans every order. On the primary it competes with checkout for the same resources; a warehouse copy isolates it but is as old as the last ETL run.": "報表會掃描每一筆訂單。在主節點上，它會和結帳搶同一份資源；放在資料倉儲的副本上則可以隔離，但資料只新到上一次 ETL 為止。",
    "Report location": "報表執行位置",
    "Report job": "報表工作",
    "Checkout": "結帳",
    "Run on the primary database": "在主資料庫上執行",
    "Run on a warehouse copy": "在資料倉儲副本上執行",
    "The report will read the live OLTP tables.": "報表會讀取線上的 OLTP 資料表。",
    "The report will read last night copy.": "報表會讀取昨晚的副本。",
    "Start the report": "啟動報表",
    "A full scan is running. Now a customer pays.": "全表掃描正在執行。現在有一位顧客要付款。",
    "Place an order": "下訂單",
    "The order waited behind the scan: analytics hurt the user-facing path.": "訂單排在掃描後面等待：分析拖累了面向使用者的路徑。",
    "The order was unaffected; the report used another machine.": "訂單不受影響；報表用的是另一台機器。",
    "Check how fresh the report is": "檢查報表有多新",
    "The report saw live data, at the price shown in checkout.": "報表看到了即時資料，代價就是結帳所顯示的結果。",
    "The report does not contain the order just placed until the next ETL load.": "在下一次 ETL 載入之前，報表不會包含剛才那筆訂單。",
    "The order exists. Where is its event?": "訂單在這裡，它的事件呢？",
    "Choose how to publish an order, then crash the process between commit and delivery.": "選擇訂單的發布方式，然後讓程序在提交與送達之間當機。",
    "One database transaction can include the order and its outbox row. The relay retries and the view deduplicates by order ID.": "同一個資料庫交易可以同時包含訂單和它的 outbox 資料列。relay 會重試，檢視則依訂單 ID 去除重複。",
    "Order store": "訂單儲存庫",
    "Publisher / outbox": "發布者 / outbox",
    "Search view": "搜尋檢視",
    "Separate writes": "分開寫入",
    "Order and event use separate writes. Commit the order next.": "訂單和事件分開寫入。接下來提交訂單。",
    "Transactional outbox": "交易式 outbox",
    "The order and pending event will commit atomically.": "訂單和待發布事件會以原子方式一起提交。",
    "Commit order": "提交訂單",
    "Order #1 is durable. Delivery has not happened.": "1 號訂單已持久保存，但事件尚未送達。",
    "Crash publisher": "讓發布者當機",
    "The process died in the commit/publish gap. Inspect what survived.": "程序在提交與發布之間的空檔掛掉了。看看留下了什麼。",
    "Restart and retry relay": "重新啟動並重試 relay",
    "The durable outbox supplied the missing event; search now contains order #1.": "持久保存的 outbox 補上了遺漏的事件；搜尋現在有 1 號訂單了。",
    "No event was stored. Restarting alone cannot discover this missing publication.": "事件從未被保存。光靠重新啟動，無法發現這次遺漏的發布。",
    "A call that can disappear": "可能憑空消失的呼叫",
    "Call the same function in-process, then as a remote service, and let something fail.": "先在同一個程序內呼叫函式，再改成呼叫遠端服務，然後讓某個環節出錯。",
    "An in-process call fails together with its caller. A network call can fail between the two machines, leaving the caller without knowing whether the work happened.": "程序內呼叫會和呼叫端一起失敗。網路呼叫則可能在兩台機器之間失敗，讓呼叫端無從得知工作到底有沒有完成。",
    "Caller": "呼叫端",
    "Call path": "呼叫路徑",
    "Callee": "被呼叫端",
    "In-process call": "程序內呼叫",
    "Caller and callee share one process.": "呼叫端與被呼叫端在同一個程序中。",
    "Remote call over the network": "透過網路遠端呼叫",
    "Caller and callee run on different machines.": "呼叫端與被呼叫端在不同機器上執行。",
    "Call charge(10)": "呼叫 charge(10)",
    "The call succeeded.": "呼叫成功。",
    "Break something during the call": "在呼叫途中弄壞某個環節",
    "Caller and callee died together, so there is no doubt about the state.": "呼叫端與被呼叫端一起掛掉，所以狀態沒有疑義。",
    "The reply was lost. The work may or may not have happened: the caller cannot tell.": "回應遺失了。工作可能做了，也可能沒做：呼叫端無法判斷。",
    "Back one step": "退回一步",
    "Next step": "下一步",
    "Play steps": "逐步播放",
    "Play whole flow": "播放完整流程",
    "Reset": "重設",
    "Event history": "事件紀錄",
    "Teaching model and assumptions": "教學模型與假設",
    "All state stays in this page. Values and ticks illustrate the stated rules; they are not infrastructure measurements.": "所有狀態都只留在這個頁面。數值與步數只用來說明上述規則，並非基礎設施的實測結果。",
    "Continue with chapter exercises in the studio": "到練習工作室繼續做本章練習",
    "Run complete. Step back to try another decision.": "執行完畢。退回一步，試試另一個決策。",
    "Prepared initial state": "已準備好的初始狀態",
    "Pause": "暫停",
    "Current system state": "目前的系統狀態",
    "Choose the next action": "選擇下一個動作",
  };
  const zhOf = en => ZH[en]
    || (/^Step \d+$/.test(en) ? en.replace('Step ', '第 ') + ' 步' : null)
    || en.replace(/^Scenario (\d+) of (\d+): $/, '情境 $1／$2：');
  const B = (en, fa) => ({en, fa, zh: zhOf(en)});
  const A = (id, label, when, run) => ({id, label, when, run});
  const at = stage => s => s.stage === stage;
  const say = (s, en, fa, from, to) => { s.message = B(en, fa); s.move = [from || 0, to === undefined ? 1 : to]; };
  const models = {};
  function add(id, title, prompt, assumption, labels, initial, actions, view) {
    models[id] = {id, title, prompt, assumption, labels, initial: () => ({stage:0, ...initial(), message:prompt, move:null}), actions, view};
  }
  add('outbox', B('The order exists. Where is its event?', 'سفارش ثبت شد؛ رویدادش کجاست؟'),
    B('Choose how to publish an order, then crash the process between commit and delivery.', 'روش انتشار سفارش را انتخاب کن؛ بعد بین ثبت و تحویل، پردازش را متوقف کن.'),
    B('One database transaction can include the order and its outbox row. The relay retries and the view deduplicates by order ID.', 'یک تراکنش می‌تواند سفارش و ردیف outbox را با هم ثبت کند. relay بازتلاش می‌کند و نما با شناسهٔ سفارش تکرار را حذف می‌کند.'),
    [B('Order store', 'مرجع سفارش'),B('Publisher / outbox', 'ناشر / outbox'),B('Search view', 'نمای جست‌وجو')],
    () => ({policy:null, order:0, pending:false, alive:true, search:0}), [
      A('direct',B('Separate writes', 'دو نوشتن جدا'),at(0),s=>{s.policy='direct';s.stage=1;say(s,'Order and event use separate writes. Commit the order next.','سفارش و رویداد جدا نوشته می‌شوند. حالا سفارش را ثبت کن.');}),
      A('outbox',B('Transactional outbox', 'outbox تراکنشی'),at(0),s=>{s.policy='outbox';s.stage=1;say(s,'The order and pending event will commit atomically.','سفارش و رویداد در انتظار، اتمیک ثبت می‌شوند.');}),
      A('commit',B('Commit order', 'ثبت سفارش'),at(1),s=>{s.order=1;s.pending=s.policy==='outbox';s.stage=2;say(s,'Order #1 is durable. Delivery has not happened.','سفارش ۱ پایدار است؛ هنوز تحویل رخ نداده.',0,1);}),
      A('crash',B('Crash publisher', 'توقف ناشر'),at(2),s=>{s.alive=false;s.stage=3;say(s,'The process died in the commit/publish gap. Inspect what survived.','پردازش در فاصلهٔ ثبت و انتشار متوقف شد. ببین چه چیزی باقی مانده است.',1,1);}),
      A('recover',B('Restart and retry relay', 'راه‌اندازی و بازتلاش relay'),at(3),s=>{s.alive=true;if(s.pending){s.search=s.order;s.pending=false;}s.stage=4;say(s,s.search?'The durable outbox supplied the missing event; search now contains order #1.':'No event was stored. Restarting alone cannot discover this missing publication.',s.search?'outbox پایدار رویداد گم‌شده را رساند؛ جست‌وجو حالا سفارش ۱ را دارد.':'رویدادی ذخیره نشده؛ راه‌اندازی مجدد به‌تنهایی این انتشار گم‌شده را پیدا نمی‌کند.',1,2);})
    ],s=>[`order=${s.order}`,`mode=${s.policy||'?'}\npending=${s.pending}\nprocess=${s.alive?'up':'down'}`,`order=${s.search}`]);

  add('queue',B('A burst meets a fixed service rate', 'برخورد موج درخواست با ظرفیت محدود'),
    B('Six requests arrive together. Choose the worker count, then advance service ticks.', 'شش درخواست با هم می‌رسند. تعداد workerها را انتخاب کن و نوبت‌های پردازش را جلو ببر.'),
    B('Each worker completes one request per illustrative tick. FIFO, identical work, no networking or coordination cost.', 'در این مدل هر worker در هر نوبت یک درخواست انجام می‌دهد؛ FIFO و کار یکسان، بدون هزینهٔ شبکه یا هماهنگی.'),
    [B('Arrivals', 'ورودی'),B('FIFO queue', 'صف FIFO'),B('Workers / completed', 'workerها / تکمیل‌شده')],
    ()=>({workers:0, queue:0, done:0, tick:0}),[
      A('one',B('1 worker', '۱ worker'),at(0),s=>{s.workers=1;s.stage=1;say(s,'One completion per tick. Send the burst.','هر نوبت یک تکمیل؛ موج را بفرست.');}),
      A('three',B('3 workers', '۳ worker'),at(0),s=>{s.workers=3;s.stage=1;say(s,'Three completions per tick, with three times the worker allocation.','هر نوبت سه تکمیل با سه برابر تخصیص worker.');}),
      A('burst',B('Send 6 requests', 'ارسال ۶ درخواست'),at(1),s=>{s.queue=6;s.stage=2;say(s,'All six arrived before any service tick; the queue is visible.','هر شش درخواست قبل از پردازش رسیدند؛ صف را می‌بینی.',0,1);}),
      A('tick',B('Serve one tick', 'یک نوبت پردازش'),s=>s.stage===2&&s.queue>0,s=>{const done=Math.min(s.queue,s.workers);s.queue-=done;s.done+=done;s.tick++;if(!s.queue)s.stage=3;say(s,`${done} completed; ${s.queue} waiting. Tail completion needs ${Math.ceil(6/s.workers)} ticks in this model.`,`${done} تکمیل و ${s.queue} در انتظار؛ آخرین درخواست در این مدل به ${Math.ceil(6/s.workers)} نوبت نیاز دارد.`,1,2);})
    ],s=>['burst=6',`waiting=${s.queue}\ntick=${s.tick}`,`workers=${s.workers}\ncompleted=${s.done}`]);

  add('models',B('Rename once, or update every copy?', 'یک تغییر نام یا اصلاح همهٔ کپی‌ها؟'),
    B('An author name appears on two posts. Choose normalized references or embedded copies, then rename.', 'نام یک نویسنده در دو پست دیده می‌شود. ارجاع رابطه‌ای یا کپی سندی را انتخاب کن و نام را تغییر بده.'),
    B('The join reads the current author row. Embedded documents are separate writes; no automatic fan-out or transaction is assumed.', 'join ردیف فعلی نویسنده را می‌خواند؛ سندهای کپی‌شده جدا نوشته می‌شوند و fan-out یا تراکنش خودکار فرض نشده است.'),
    [B('Author row', 'ردیف نویسنده'),B('Post A', 'پست A'),B('Post B', 'پست B')],
    ()=>({mode:null,author:'Mina',a:'Mina',b:'Mina'}),[
      A('join',B('Reference author ID', 'ارجاع با شناسهٔ نویسنده'),at(0),s=>{s.mode='join';s.stage=1;say(s,'Both posts reference author #7.','هر دو پست به نویسندهٔ ۷ ارجاع دارند.');}),
      A('embed',B('Embed author name', 'کپی نام داخل سند'),at(0),s=>{s.mode='embed';s.stage=1;say(s,'Each post stores its own author-name copy.','هر پست کپی جداگانهٔ نام نویسنده را نگه می‌دارد.');}),
      A('rename',B('Rename to Sara', 'تغییر نام به سارا'),at(1),s=>{s.author='Sara';if(s.mode==='join'){s.a=s.b='Sara';}else{s.a='Sara';}s.stage=2;say(s,s.mode==='join'?'A join resolves both references to the updated row.':'The author and post A changed; post B still has the old copy.',s.mode==='join'?'join هر دو ارجاع را به ردیف به‌روز متصل می‌کند.':'نویسنده و پست A تغییر کردند؛ پست B هنوز کپی قدیمی را دارد.',0,1);}),
      A('read',B('Read post B', 'خواندن پست B'),at(2),s=>{s.stage=3;say(s,`Post B shows ${s.b}. ${s.mode==='join'?'One authoritative name, with a join at read time.':'Duplication requires explicit propagation; locality trades off update work.'}`,`پست B نام ${s.b} را نشان می‌دهد. ${s.mode==='join'?'یک نام مرجع با join هنگام خواندن.':'تکثیر داده به انتشار صریح تغییر نیاز دارد؛ دسترسی محلی هزینهٔ به‌روزرسانی دارد.'}`,0,2);}),
      A('repair',B('Propagate to post B', 'انتشار تغییر به پست B'),s=>s.stage===3&&s.mode==='embed',s=>{s.b=s.author;s.stage=4;say(s,'The second copy is repaired by an additional write.','کپی دوم با یک نوشتن اضافه اصلاح شد.',0,2);})
    ],s=>[`id=7\nname=${s.author}`,`${s.mode==='join'?'author_id=7 →':'name='}${s.a}`,`${s.mode==='join'?'author_id=7 →':'name='}${s.b}`]);

  add('wal',B('What survives a crash?', 'بعد از خرابی چه چیزی می‌ماند؟'),
    B('Write x=7 into memory, crash before flushing the table, and recover.', 'مقدار x=7 را در حافظه بنویس، قبل از flush جدول خرابی ایجاد کن و بازیابی کن.'),
    B('Acknowledged WAL records are fsynced to durable storage. A crash loses RAM; it does not corrupt the durable log or table.', 'رکورد WAL پیش از تأیید با fsync پایدار می‌شود؛ خرابی RAM را پاک می‌کند ولی لاگ و جدول پایدار را خراب نمی‌کند.'),
    [B('Memtable (RAM)', 'memtable در RAM'),B('Durable WAL', 'WAL پایدار'),B('SSTable (disk)', 'SSTable روی دیسک')],
    ()=>({walOn:false,mem:null,wal:null,disk:null,down:false}),[
      A('wal',B('Enable durable WAL', 'فعال‌کردن WAL پایدار'),at(0),s=>{s.walOn=true;s.stage=1;say(s,'A log record must become durable before acknowledgement.','رکورد لاگ پیش از تأیید باید پایدار شود.');}),
      A('ram',B('Acknowledge RAM only', 'تأیید فقط از RAM'),at(0),s=>{s.stage=1;say(s,'RAM-only acknowledgement can lose this write after a crash.','تأیید از RAM می‌تواند این نوشتن را پس از خرابی از دست بدهد.');}),
      A('write',B('Write x=7', 'نوشتن x=7'),at(1),s=>{s.mem=7;if(s.walOn)s.wal=7;s.stage=2;say(s,'Write acknowledged; the SSTable has not been flushed.','نوشتن تأیید شد؛ هنوز SSTable نوشته نشده است.',0,1);}),
      A('crash',B('Crash before flush', 'خرابی قبل از flush'),at(2),s=>{s.mem=null;s.down=true;s.stage=3;say(s,'Volatile memory vanished. Inspect the durable bytes.','حافظهٔ موقت از بین رفت؛ بایت‌های پایدار را بررسی کن.',0,0);}),
      A('recover',B('Replay WAL', 'بازپخش WAL'),at(3),s=>{s.down=false;s.mem=s.wal;s.stage=4;say(s,s.mem===7?'Replay restored x=7 from the durable WAL.':'There is no durable record to replay: the acknowledged write is lost.',s.mem===7?'بازپخش WAL پایدار مقدار x=7 را برگرداند.':'رکورد پایداری برای بازپخش نیست؛ نوشتن تأییدشده گم شد.',1,0);}),
      A('flush',B('Flush recovered table', 'flush جدول بازیابی‌شده'),at(4),s=>{s.disk=s.mem;s.stage=5;say(s,'The current memtable was flushed. Recovery cannot invent missing data.','memtable فعلی روی دیسک نوشته شد؛ بازیابی نمی‌تواند دادهٔ گم‌شده بسازد.',0,2);})
    ],s=>[`x=${s.mem??'∅'}\nprocess=${s.down?'down':'up'}`,`x=${s.wal??'∅'}\nenabled=${s.walOn}`,`x=${s.disk??'∅'}`]);

  add('schema',B('An old service edits a new record', 'سرویس قدیمی یک رکورد جدید را ویرایش می‌کند'),
    B('A v2 record contains a locale field unknown to v1. Pass it through an old reader and back to v2.', 'رکورد v2 فیلد locale دارد که v1 نمی‌شناسد. آن را از خوانندهٔ قدیمی عبور بده و به v2 برگردان.'),
    B('Tagged fields have stable identifiers. This is a read-modify-write round trip; unknown-field retention depends on the codec and application.', 'شناسهٔ فیلدها ثابت است. این چرخه خواندن، ویرایش و نوشتن است؛ حفظ فیلد ناشناخته به codec و برنامه بستگی دارد.'),
    [B('v2 writer', 'نویسنده v2'),B('v1 intermediary', 'واسط v1'),B('v2 reader', 'خواننده v2')],
    ()=>({keep:null,wire:{name:'Mina',locale:'fa'},old:null,result:null}),[
      A('preserve',B('Preserve unknown fields', 'حفظ فیلد ناشناخته'),at(0),s=>{s.keep=true;s.stage=1;say(s,'The old intermediary retains unknown tagged fields.','واسط قدیمی فیلدهای تگ‌دار ناشناخته را نگه می‌دارد.');}),
      A('drop',B('Rebuild known fields only', 'بازسازی فقط فیلدهای شناخته‌شده'),at(0),s=>{s.keep=false;s.stage=1;say(s,'Reconstructing only known fields may discard new information.','بازسازی فقط فیلدهای شناخته‌شده می‌تواند اطلاعات جدید را حذف کند.');}),
      A('decode',B('Decode with v1', 'decode با v1'),at(1),s=>{s.old=s.keep?{...s.wire}:{name:s.wire.name};s.stage=2;say(s,'v1 understands name, but not locale.','نسخهٔ v1 نام را می‌فهمد ولی locale را نمی‌شناسد.',0,1);}),
      A('edit',B('Edit name and re-encode', 'ویرایش نام و encode مجدد'),at(2),s=>{s.old.name='Sara';s.stage=3;say(s,'The old service changed name without understanding locale.','سرویس قدیمی نام را بدون درک locale تغییر داد.',1,1);}),
      A('read',B('Decode with v2', 'decode با v2'),at(3),s=>{s.result={...s.old};s.stage=4;say(s,s.result.locale?'The new reader recovered locale=fa; the unknown field survived.':'locale disappeared in the round trip. Parsing successfully did not preserve information.',s.result.locale?'خوانندهٔ جدید locale=fa را بازیابی کرد؛ فیلد ناشناخته حفظ شد.':'locale در چرخه حذف شد؛ موفقیت parse به معنی حفظ اطلاعات نیست.',1,2);})
    ],s=>[JSON.stringify(s.wire),s.old?JSON.stringify(s.old):'∅',s.result?JSON.stringify(s.result):'∅']);

  add('replication',B('Read your own profile update', 'ویرایش پروفایلت را بخوان'),
    B('Write a new profile value, hold replication, and choose where the read goes.', 'پروفایل را تغییر بده، تکثیر را عقب بینداز و مقصد خواندن را انتخاب کن.'),
    B('Single leader, one asynchronous follower, no failover. A leader read sees its committed write; a delayed follower can return the previous value.', 'یک رهبر و یک follower ناهمزمان، بدون failover؛ خواندن رهبر نوشتن ثبت‌شده را می‌بیند و follower عقب‌مانده ممکن است مقدار قبلی را برگرداند.'),
    [B('Client', 'کاربر'),B('Leader', 'رهبر'),B('Follower', 'پیرو')],
    ()=>({leader:0,follower:0,pending:false,read:null}),[
      A('write',B('Write profile v1', 'نوشتن پروفایل v1'),at(0),s=>{s.leader=1;s.pending=true;s.stage=1;say(s,'Leader committed v1. The replication message is still in flight.','رهبر v1 را ثبت کرد؛ پیام تکثیر هنوز در راه است.',0,1);}),
      A('hold',B('Hold replication message', 'تأخیر پیام تکثیر'),at(1),s=>{s.stage=2;say(s,'The write succeeded, while the follower remains at v0. Choose a read route.','نوشتن موفق است ولی پیرو هنوز v0 دارد؛ مسیر خواندن را انتخاب کن.',1,2);}),
      A('follower',B('Read follower', 'خواندن پیرو'),at(2),s=>{s.read=s.follower;s.stage=3;say(s,`Follower returned v${s.read}; the client observed stale data.`,`پیرو v${s.read} برگرداند؛ کاربر دادهٔ قدیمی دید.`,2,0);}),
      A('leader',B('Read leader', 'خواندن رهبر'),at(2),s=>{s.read=s.leader;s.stage=3;say(s,'Leader returned v1. Routing this session to the leader supplies read-your-writes in this model.','رهبر v1 برگرداند؛ مسیریابی این نشست به رهبر در این مدل خواندنِ نوشتنِ خود را تضمین می‌کند.',1,0);}),
      A('deliver',B('Deliver delayed message', 'تحویل پیام عقب‌افتاده'),at(3),s=>{s.follower=s.leader;s.pending=false;s.stage=4;say(s,'The follower caught up. A later read can be fresh even though the earlier read was stale.','پیرو همگام شد؛ خواندن بعدی می‌تواند تازه باشد حتی اگر قبلی قدیمی بود.',1,2);})
    ],s=>[`last read=${s.read===null?'∅':'v'+s.read}`,`profile=v${s.leader}`,`profile=v${s.follower}\nmessage=${s.pending?'pending':'none'}`]);

  add('failover',B('The leader dies after acknowledging a write', 'رهبر بعد از تأیید نوشتن می‌میرد'),
    B('Choose async or synchronous replication, acknowledge a write, kill the leader and promote the follower.', 'تکثیر ناهمزمان یا همزمان را انتخاب کن، نوشتن را تأیید کن، رهبر را بکش و follower را ارتقا بده.'),
    B('One leader and one follower, manual promotion, no third node. Synchronous means the follower stores the write before the client is acknowledged.', 'یک رهبر و یک follower، ارتقای دستی و بدون گره سوم؛ همزمان یعنی follower پیش از تأیید به کاربر نوشتن را ذخیره کرده است.'),
    [B('Old leader', 'رهبر قبلی'),B('Follower', 'پیرو'),B('Client', 'کاربر')],
    ()=>({sync:null,leader:0,follower:0,acked:false,down:false,promoted:false,lost:false}),[
      A('async',B('Asynchronous replication', 'تکثیر ناهمزمان'),at(0),s=>{s.sync=false;s.stage=1;say(s,'The leader acknowledges before the follower has the write.','رهبر پیش از رسیدن نوشتن به follower تأیید می‌دهد.');}),
      A('sync',B('Synchronous replication', 'تکثیر همزمان'),at(0),s=>{s.sync=true;s.stage=1;say(s,'The leader waits for the follower before acknowledging.','رهبر پیش از تأیید منتظر follower می‌ماند.');}),
      A('write',B('Write v1 and acknowledge', 'نوشتن v1 و تأیید'),at(1),s=>{s.leader=1;s.follower=s.sync?1:0;s.acked=true;s.stage=2;say(s,s.sync?'The client was acknowledged after both copies stored v1.':'The client was acknowledged. Only the leader has v1; the message is still in flight.',s.sync?'کاربر پس از ذخیرهٔ v1 روی هر دو کپی تأیید گرفت.':'کاربر تأیید گرفت ولی فقط رهبر v1 را دارد؛ پیام هنوز در راه است.',0,1);}),
      A('crash',B('Kill the leader', 'از کار انداختن رهبر'),at(2),s=>{s.down=true;s.stage=3;say(s,'The leader is gone. Its unreplicated bytes are unreachable.','رهبر از دسترس خارج شد؛ بایت‌های تکثیرنشده‌اش در دسترس نیستند.',0,0);}),
      A('promote',B('Promote the follower', 'ارتقای follower'),at(3),s=>{s.promoted=true;s.stage=4;say(s,`The new leader serves v${s.follower}. ${s.follower?'The acknowledged write is present.':'The acknowledged write is missing from the new leader.'}`,`رهبر جدید v${s.follower} را سرو می‌کند. ${s.follower?'نوشتن تأییدشده موجود است.':'نوشتن تأییدشده روی رهبر جدید نیست.'}`,1,2);}),
      A('rejoin',B('Old leader rejoins', 'بازگشت رهبر قبلی'),at(4),s=>{s.down=false;if(s.leader>s.follower){s.lost=true;s.leader=s.follower;}s.stage=5;say(s,s.lost?'The old leader must discard v1: an acknowledged write was lost in failover.':'The old leader rejoins as a follower; nothing was lost.',s.lost?'رهبر قبلی باید v1 را دور بریزد؛ نوشتن تأییدشده در failover گم شد.':'رهبر قبلی به‌عنوان follower برمی‌گردد؛ چیزی گم نشد.',1,0);})
    ],s=>[`v${s.leader}\n${s.down?'down':'up'}${s.lost?'\ndiscarded v1':''}`,`v${s.follower}\nrole=${s.promoted?'leader':'follower'}`,`ack=${s.acked}\nmode=${s.sync===null?'?':s.sync?'sync':'async'}`]);

  add('monotonic',B('Two reads, time goes backwards', 'دو خواندن و بازگشت زمان به عقب'),
    B('Choose how reads are routed, then read the same profile twice while one follower lags.', 'مسیریابی خواندن را انتخاب کن و وقتی یک follower عقب است، یک پروفایل را دو بار بخوان.'),
    B('Follower A has v1 and follower B is still at v0. The first read lands on A. Random routing may send the second read to B; sticky routing pins the session to A.', 'follower A مقدار v1 را دارد و B هنوز v0 دارد. خواندن اول به A می‌رسد؛ مسیریابی تصادفی ممکن است خواندن دوم را به B بفرستد و sticky نشست را به A می‌بندد.'),
    [B('Follower A', 'پیرو A'),B('Follower B', 'پیرو B'),B('Client observations', 'مشاهدات کاربر')],
    ()=>({mode:null,a:1,b:0,seen:[]}),[
      A('random',B('Random replica per read', 'هر خواندن به یک replica تصادفی'),at(0),s=>{s.mode='random';s.stage=1;say(s,'Each read may reach a different follower.','هر خواندن ممکن است به follower دیگری برسد.');}),
      A('sticky',B('Pin session to one replica', 'نشست به یک replica بسته شود'),at(0),s=>{s.mode='sticky';s.stage=1;say(s,'All reads in this session go to the same follower.','همهٔ خواندن‌های این نشست به یک follower می‌روند.');}),
      A('first',B('First read', 'خواندن اول'),at(1),s=>{s.seen=[s.a];s.stage=2;say(s,'Read 1 hit follower A and returned v1.','خواندن ۱ به A رسید و v1 برگرداند.',2,0);}),
      A('second',B('Second read', 'خواندن دوم'),at(2),s=>{const v=s.mode==='sticky'?s.a:s.b;s.seen.push(v);s.stage=3;say(s,v<s.seen[0]?'The client saw v1, then v0: its own timeline moved backwards.':'The client saw v1 twice; it never went back in time.',v<s.seen[0]?'کاربر اول v1 و بعد v0 دید؛ زمان از دید او به عقب رفت.':'کاربر دو بار v1 دید؛ زمان به عقب نرفت.',2,v<s.seen[0]?1:0);}),
      A('catchup',B('Follower B catches up', 'همگام‌شدن B'),at(3),s=>{s.b=1;s.stage=4;say(s,'B is current now, but the earlier observation order is unchanged.','B حالا به‌روز است ولی ترتیب مشاهده‌های قبلی تغییر نمی‌کند.',1,1);})
    ],s=>[`v${s.a}`,`v${s.b}`,`reads=[${s.seen.map(v=>'v'+v)}]\nrouting=${s.mode||'?'}`]);

  add('leaderless',B('Do the write and read quorums overlap?', 'آیا quorum نوشتن و خواندن هم‌پوشانی دارند؟'),
    B('Three replicas, one write. Choose how many acknowledgements the write and the read wait for.', 'سه replica و یک نوشتن؛ تعداد تأییدهایی را که نوشتن و خواندن صبر می‌کنند انتخاب کن.'),
    B('n=3. The write reaches replicas 1..w. The read contacts the last r replicas, the worst case. If w+r>n, at least one contacted replica has the write.', 'n=۳؛ نوشتن به replicaهای ۱ تا w می‌رسد و خواندن بدترین حالت، یعنی r replica آخر، را می‌پرسد. اگر w+r>n باشد دست‌کم یک replica پرسیده‌شده نوشتن را دارد.'),
    [B('Replica 1', 'replica ۱'),B('Replica 2', 'replica ۲'),B('Replica 3', 'replica ۳')],
    ()=>({w:0,r:0,vals:[0,0,0],result:null}),[
      A('w1',B('Write waits for 1 ack (w=1)', 'نوشتن با ۱ تأیید (w=1)'),at(0),s=>{s.w=1;s.stage=1;say(s,'The write succeeds once one replica stores it.','نوشتن با ذخیره روی یک replica موفق می‌شود.');}),
      A('w2',B('Write waits for 2 acks (w=2)', 'نوشتن با ۲ تأیید (w=2)'),at(0),s=>{s.w=2;s.stage=1;say(s,'The write succeeds once two replicas store it.','نوشتن با ذخیره روی دو replica موفق می‌شود.');}),
      A('r1',B('Read asks 1 replica (r=1)', 'خواندن از ۱ replica (r=1)'),at(1),s=>{s.r=1;s.stage=2;say(s,'The read returns the first answer it gets.','خواندن اولین پاسخ را برمی‌گرداند.');}),
      A('r2',B('Read asks 2 replicas (r=2)', 'خواندن از ۲ replica (r=2)'),at(1),s=>{s.r=2;s.stage=2;say(s,'The read compares two answers and keeps the newest.','خواندن دو پاسخ را مقایسه می‌کند و جدیدترین را نگه می‌دارد.');}),
      A('write',B('Write v1', 'نوشتن v1'),at(2),s=>{for(let i=0;i<s.w;i++)s.vals[i]=1;s.stage=3;say(s,`v1 is stored on ${s.w} replica(s). The rest have not seen it yet.`,`v1 روی ${s.w} replica ذخیره شد؛ بقیه هنوز آن را ندیده‌اند.`,0,1);}),
      A('read',B('Read (worst-case replicas)', 'خواندن (بدترین انتخاب replica)'),at(3),s=>{s.result=Math.max(...s.vals.slice(3-s.r));s.stage=4;say(s,s.result?`w+r=${s.w+s.r}>3: the read overlapped a replica holding v1.`:`w+r=${s.w+s.r}≤3: the read missed every replica holding v1 and returned stale v0.`,s.result?`w+r=${s.w+s.r}>۳؛ خواندن با replicaی که v1 دارد هم‌پوشانی داشت.`:`w+r=${s.w+s.r}≤۳؛ خواندن به هیچ replicaی که v1 دارد نرسید و v0 قدیمی را برگرداند.`,2,0);})
    ],s=>s.vals.map((v,i)=>`v${v}${s.stage===4&&i>=3-s.r?'\n← read asked':''}`));

  add('hotkey',B('One popular key, three shards', 'یک کلید محبوب، سه shard'),
    B('Eight increments target one key. Try adding an idle shard or splitting the counter into salted keys.', 'هشت افزایش برای یک کلید می‌رسد؛ افزودن shard بیکار یا تقسیم شمارنده به کلیدهای saltشده را امتحان کن.'),
    B('Each shard handles two increments per tick. Salted counter writes are spread evenly and require read-time aggregation; ordinary single-key writes are not.', 'هر shard در هر نوبت دو افزایش انجام می‌دهد؛ نوشتن شمارندهٔ saltشده یکنواخت پخش می‌شود و خواندن تجمیعی لازم دارد؛ کلید عادی چنین نیست.'),
    [B('Shard A', 'shard A'),B('Shard B', 'shard B'),B('Shard C', 'shard C')],
    ()=>({mode:null,queues:[0,0,0],done:[0,0,0],tick:0}),[
      A('add',B('Add an idle shard', 'افزودن shard بیکار'),at(0),s=>{s.mode='one-key';s.stage=1;say(s,'Hashing still routes one key to one owner; adding a shard alone does not split this key.','hash همچنان یک کلید را به یک مالک می‌فرستد؛ افزودن shard به‌تنهایی این کلید را تقسیم نمی‌کند.');}),
      A('salt',B('Salt a counter into 3 keys', 'تقسیم شمارنده به ۳ کلید'),at(0),s=>{s.mode='salt';s.stage=1;say(s,'This changes the data model: three sub-counters must be summed on reads.','مدل داده تغییر می‌کند؛ سه زیرشمارنده هنگام خواندن باید جمع شوند.');}),
      A('send',B('Send 8 increments', 'ارسال ۸ افزایش'),at(1),s=>{s.queues=s.mode==='salt'?[3,3,2]:[8,0,0];s.stage=2;say(s,'Inspect the per-shard queues before service.','پیش از پردازش صف هر shard را ببین.',0,2);}),
      A('tick',B('Serve one tick', 'یک نوبت پردازش'),s=>s.stage===2&&s.queues.some(Boolean),s=>{s.queues=s.queues.map((n,i)=>{const k=Math.min(2,n);s.done[i]+=k;return n-k;});s.tick++;if(!s.queues.some(Boolean))s.stage=3;say(s,`After ${s.tick} ticks: ${s.done.reduce((a,b)=>a+b,0)} increments completed. ${s.mode==='salt'?'Reads aggregate all sub-counters.':'Other shards cannot help this single key.'}`,`پس از ${s.tick} نوبت، ${s.done.reduce((a,b)=>a+b,0)} افزایش تکمیل شد؛ ${s.mode==='salt'?'خواندن همهٔ زیرشمارنده‌ها را جمع می‌کند.':'shardهای دیگر به این تک‌کلید کمک نمی‌کنند.'}`,0,2);})
    ],s=>s.queues.map((n,i)=>`waiting=${n}\ncompleted=${s.done[i]}`));

  add('seat',B('Two buyers, one last seat', 'دو خریدار و آخرین صندلی'),
    B('Both buyers read remaining=1. Choose an unconditional insert or an atomic guarded reservation.', 'هر دو خریدار remaining=1 می‌خوانند؛ درج بدون شرط یا رزرو اتمیک با شرط را انتخاب کن.'),
    B('The guarded transaction checks remaining > 0 and decrements it atomically. Blind inserts only check an earlier read; bookings are separate rows.', 'تراکنش محافظت‌شده remaining > 0 را بررسی و اتمیک کم می‌کند؛ درج ساده فقط به خواندن قبلی تکیه دارد و رزروها ردیف‌های جدا هستند.'),
    [B('Buyer A', 'خریدار A'),B('Reservation store', 'مرجع رزرو'),B('Buyer B', 'خریدار B')],
    ()=>({guard:false,a:null,b:null,remaining:1,bookings:[],aResult:null,bResult:null}),[
      A('blind',B('Check then insert', 'بررسی و سپس درج جدا'),at(0),s=>{s.stage=1;say(s,'The check is separate from the write; both clients can pass.','بررسی از نوشتن جداست؛ هر دو کاربر ممکن است عبور کنند.');}),
      A('guard',B('Atomic conditional reservation', 'رزرو اتمیک شرطی'),at(0),s=>{s.guard=true;s.stage=1;say(s,'The database will enforce the invariant at reservation time.','پایگاه داده شرط را هنگام رزرو اعمال می‌کند.');}),
      A('read',B('Both read remaining', 'خواندن موجودی توسط هر دو'),at(1),s=>{s.a=s.b=s.remaining;s.stage=2;say(s,'Both snapshots show one available seat. Reads alone reserve nothing.','هر دو snapshot یک صندلی آزاد می‌بینند؛ خواندن صندلی را رزرو نمی‌کند.',1,2);}),
      A('a',B('Reserve for A', 'رزرو برای A'),at(2),s=>{s.bookings.push('A');s.remaining=0;s.aResult='reserved';s.stage=3;say(s,'A reserved the last seat. B still holds the old observation.','A آخرین صندلی را رزرو کرد؛ B هنوز مشاهدهٔ قبلی را دارد.',0,1);}),
      A('b',B('Reserve for B', 'رزرو برای B'),at(3),s=>{if(s.guard){s.bResult='rejected';}else{s.bookings.push('B');s.bResult='reserved';}s.stage=4;say(s,s.guard?'The atomic condition sees zero remaining and rejects B; one booking survives.':'B trusted its old read and inserted another booking. Two bookings now claim one seat.',s.guard?'شرط اتمیک موجودی صفر را می‌بیند و B را رد می‌کند؛ یک رزرو باقی ماند.':'B به خواندن قبلی اعتماد کرد و رزرو دیگری نوشت؛ دو رزرو برای یک صندلی ثبت شد.',2,1);})
    ],s=>[`read=${s.a??'∅'}\nresult=${s.aResult||'∅'}`,`remaining=${s.remaining}\nbookings=[${s.bookings}]`,`read=${s.b??'∅'}\nresult=${s.bResult||'∅'}`]);

  add('retry',B('Timeout does not mean rollback', 'timeout به معنی rollback نیست'),
    B('Commit a payment, lose its reply, then choose the retry identity.', 'پرداخت را ثبت کن، پاسخ را گم کن و هویت بازتلاش را انتخاب کن.'),
    B('The durable payment store atomically deduplicates request IDs with the effect. Responses can be lost independently of commits.', 'مرجع پایدار پرداخت، شناسهٔ درخواست و اثر آن را اتمیک ثبت و تکرار را حذف می‌کند؛ پاسخ مستقل از commit ممکن است گم شود.'),
    [B('Client knowledge', 'دانش کاربر'),B('Network', 'شبکه'),B('Payment store', 'مرجع پرداخت')],
    ()=>({charges:0,ids:[],knowledge:'not sent',reply:'∅'}),[
      A('send',B('Send payment request #42', 'ارسال درخواست پرداخت ۴۲'),at(0),s=>{s.charges=1;s.ids=[42];s.knowledge='waiting';s.reply='success in flight';s.stage=1;say(s,'The server committed one payment; the success response is in flight.','سرور یک پرداخت ثبت کرد؛ پاسخ موفقیت هنوز در راه است.',0,2);}),
      A('drop',B('Lose response; timeout', 'گم‌کردن پاسخ و timeout'),at(1),s=>{s.knowledge='outcome unknown';s.reply='lost';s.stage=2;say(s,'The client cannot distinguish a lost request from a lost reply. The server state did not roll back.','کاربر نمی‌تواند درخواست گم‌شده را از پاسخ گم‌شده تشخیص دهد؛ وضعیت سرور rollback نشده است.',2,1);}),
      A('same',B('Retry with ID #42', 'بازتلاش با همان شناسهٔ ۴۲'),at(2),s=>{s.knowledge='success known';s.reply='cached result';s.stage=3;say(s,'The store found #42 and returned its original result without another charge.','مرجع شناسهٔ ۴۲ را یافت و نتیجهٔ قبلی را بدون پرداخت دوباره برگرداند.',2,0);}),
      A('new',B('Retry with new ID #43', 'بازتلاش با شناسهٔ جدید ۴۳'),at(2),s=>{s.charges++;s.ids.push(43);s.knowledge='success known';s.reply='new result';s.stage=3;say(s,'A new identity looks like a new payment: the customer was charged twice.','هویت جدید یک پرداخت جدید به نظر می‌رسد؛ مشتری دوبار پرداخت کرد.',0,2);})
    ],s=>[s.knowledge,s.reply,`charges=${s.charges}\nids=[${s.ids}]`]);

  add('quorum',B('A leader needs a majority', 'رهبر به اکثریت نیاز دارد'),
    B('Partition a three-voter group, then decide which side receives the write.', 'گروه سه‌رأی‌دهنده را تقسیم کن و مقصد نوشتن را انتخاب کن.'),
    B('A simplified leader-based crash-fault model: a commit needs 2/3 durable acknowledgements in the current term; no membership changes or Byzantine faults.', 'مدل سادهٔ رهبرمحور با خرابی توقف؛ commit به تأیید پایدار ۲ از ۳ عضو در term فعلی نیاز دارد؛ عضویت ثابت و بدون خطای بیزانسی.'),
    [B('Voter A / old leader', 'رأی‌دهنده A / رهبر قبلی'),B('Voter B', 'رأی‌دهنده B'),B('Voter C', 'رأی‌دهنده C')],
    ()=>({split:false,term:[1,1,1],logs:[0,0,0],committed:[false,false,false],target:null}),[
      A('partition',B('Partition A | B,C', 'تقسیم A | B,C'),at(0),s=>{s.split=true;s.stage=1;say(s,'A is isolated; B and C can communicate. A name or lease alone is not a majority.','A جداست؛ B و C به هم دسترسی دارند. نام رهبر یا lease به‌تنهایی اکثریت نیست.',0,1);}),
      A('minority',B('Write to old leader A', 'نوشتن به رهبر قبلی A'),at(1),s=>{s.logs[0]=1;s.target='A';s.stage=2;say(s,'A appended locally but has only 1/3 votes. No committed success can be returned.','A محلی append کرد ولی فقط ۱ از ۳ رأی دارد؛ موفقیت ثبت‌شده نمی‌تواند برگرداند.',0,0);}),
      A('majority',B('Elect B; write to B,C', 'انتخاب B و نوشتن در B,C'),at(1),s=>{s.term[1]=s.term[2]=2;s.logs[1]=s.logs[2]=1;s.committed[1]=s.committed[2]=true;s.target='BC';s.stage=2;say(s,'B wins term 2 with C. Two durable copies form a majority, so this entry commits.','B با C در term ۲ انتخاب شد؛ دو کپی پایدار اکثریت می‌سازند و entry ثبت می‌شود.',1,2);}),
      A('heal',B('Heal network', 'وصل‌کردن شبکه'),at(2),s=>{s.split=false;s.term=[2,2,2];if(s.target==='BC'){s.logs[0]=1;s.committed[0]=true;}else{s.logs[0]=0;}s.stage=3;say(s,s.target==='BC'?'A accepts the higher term and catches up with the committed majority.':'B and C elect a new-term leader; A discards the minority-only tentative entry, which never committed.',s.target==='BC'?'A term بالاتر را می‌پذیرد و با اکثریت ثبت‌شده همگام می‌شود.':'B و C رهبر term جدید را انتخاب می‌کنند؛ A ورودی موقتِ فقط اقلیت را که commit نشده بود حذف می‌کند.',1,0);})
    ],s=>s.logs.map((n,i)=>`entry=${n}\n${s.committed[i]?'committed':'uncommitted'}\nterm=${s.term[i]}${s.split&&i===0?' · isolated':''}`));

  add('batch',B('Retry a task without duplicating output', 'بازتلاش task بدون خروجی تکراری'),
    B('A task writes two output rows and crashes before completion acknowledgement. Choose its publication strategy.', 'task دو ردیف خروجی می‌نویسد و پیش از تأیید اتمام متوقف می‌شود؛ روش انتشار را انتخاب کن.'),
    B('Input is deterministic. The staged strategy atomically publishes one winning attempt manifest; direct append has no deduplication.', 'ورودی قطعی است؛ روش staging مانیفست یک تلاش برنده را اتمیک منتشر می‌کند؛ append مستقیم حذف تکرار ندارد.'),
    [B('Task attempt', 'تلاش task'),B('Attempt staging', 'فضای موقت تلاش'),B('Published output', 'خروجی منتشرشده')],
    ()=>({mode:null,attempt:1,temp:[],output:[],failed:false}),[
      A('append',B('Append directly', 'append مستقیم'),at(0),s=>{s.mode='append';s.stage=1;say(s,'Each attempt appends to shared visible output.','هر تلاش به خروجی قابل مشاهدهٔ مشترک اضافه می‌کند.');}),
      A('stage',B('Stage then atomic publish', 'staging و انتشار اتمیک'),at(0),s=>{s.mode='stage';s.stage=1;say(s,'Attempt-local output is invisible until publication.','خروجی هر تلاش تا انتشار دیده نمی‌شود.');}),
      A('run',B('Write first attempt', 'نوشتن تلاش اول'),at(1),s=>{if(s.mode==='stage')s.temp=['a','b'];else s.output.push('a','b');s.stage=2;say(s,'Attempt 1 produced rows a and b, before completion was acknowledged.','تلاش ۱ قبل از تأیید اتمام، ردیف‌های a و b را تولید کرد.',0,s.mode==='stage'?1:2);}),
      A('crash',B('Crash before acknowledgement', 'خرابی پیش از تأیید'),at(2),s=>{s.failed=true;s.stage=3;say(s,'The scheduler sees no completed task and will retry.','زمان‌بند task تکمیل‌شده نمی‌بیند و بازتلاش می‌کند.',0,0);}),
      A('retry',B('Run attempt 2 and publish', 'اجرای تلاش ۲ و انتشار'),at(3),s=>{s.attempt=2;s.failed=false;if(s.mode==='stage'){s.temp=['a','b'];s.output=[...s.temp];}else{s.output.push('a','b');}s.stage=4;say(s,s.mode==='stage'?'One winning attempt manifest exposes a,b once; the orphaned attempt can be cleaned.':'Direct append exposed a,b twice. Task retry alone does not make the sink exactly-once.',s.mode==='stage'?'مانیفست یک تلاش برنده a,b را یک بار نشان می‌دهد؛ تلاش رهاشده قابل پاک‌کردن است.':'append مستقیم a,b را دوبار نشان داد؛ بازتلاش task به‌تنهایی خروجی را exactly-once نمی‌کند.',1,2);})
    ],s=>[`attempt=${s.attempt}\nstate=${s.failed?'crashed':'running'}`,`rows=[${s.temp}]`,`rows=[${s.output}]`]);

  add('consumer',B('Crash between the effect and acknowledgement', 'خرابی بین اثر و تأیید پیام'),
    B('Apply event #9, crash before acknowledgement, and redeliver it.', 'رویداد ۹ را اعمال کن، پیش از ack خرابی ایجاد کن و دوباره تحویلش بده.'),
    B('At-least-once delivery. With deduplication, event ID and counter effect commit in one durable sink transaction; acknowledgements are separate.', 'تحویل at-least-once؛ در روش حذف تکرار، شناسهٔ رویداد و اثر شمارنده در یک تراکنش پایدار مقصد ثبت می‌شوند و ack جداست.'),
    [B('Broker', 'بروکر'),B('Consumer', 'مصرف‌کننده'),B('Durable sink', 'مقصد پایدار')],
    ()=>({dedup:false,delivered:0,count:0,seen:[],acked:false,down:false}),[
      A('plain',B('Apply every delivery', 'اعمال هر تحویل'),at(0),s=>{s.stage=1;say(s,'Every delivery increments the sink counter.','هر تحویل شمارندهٔ مقصد را زیاد می‌کند.');}),
      A('dedup',B('Atomic event-ID deduplication', 'حذف تکرار اتمیک با شناسه'),at(0),s=>{s.dedup=true;s.stage=1;say(s,'Effect and event ID will commit together in the sink.','اثر و شناسهٔ رویداد با هم در مقصد commit می‌شوند.');}),
      A('apply',B('Deliver #9 and commit effect', 'تحویل ۹ و ثبت اثر'),at(1),s=>{s.delivered=1;s.count=1;if(s.dedup)s.seen=[9];s.stage=2;say(s,'The effect committed. The broker has not received an acknowledgement.','اثر ثبت شد؛ بروکر هنوز ack دریافت نکرده است.',0,2);}),
      A('crash',B('Crash before ack', 'خرابی قبل از ack'),at(2),s=>{s.down=true;s.stage=3;say(s,'The broker still considers #9 unacknowledged. Sink state survives the consumer crash.','بروکر هنوز ۹ را تأییدنشده می‌داند؛ وضعیت مقصد از خرابی مصرف‌کننده جان سالم برد.',1,1);}),
      A('redeliver',B('Restart and redeliver #9', 'راه‌اندازی و تحویل دوبارهٔ ۹'),at(3),s=>{s.down=false;s.delivered++;if(!s.dedup)s.count++;s.acked=true;s.stage=4;say(s,s.dedup?'The durable seen-ID suppresses the second effect, then the consumer acknowledges.':'The redelivery increments again. Acknowledging later cannot undo the duplicate effect.',s.dedup?'شناسهٔ پایدار اثر دوم را حذف می‌کند؛ سپس مصرف‌کننده ack می‌دهد.':'تحویل دوباره یک افزایش دیگر ایجاد کرد؛ ack بعدی اثر تکراری را خنثی نمی‌کند.',0,2);})
    ],s=>[`deliveries=${s.delivered}\nacked=${s.acked}`,`process=${s.down?'down':'up'}`,`count=${s.count}\nseen=[${s.seen}]`]);

  add('rebuild',B('Rebuild a projection from its source', 'بازسازی نما از مرجع داده'),
    B('Two confirmed orders feed a derived total. Corrupt the projection, then choose a recovery source.', 'دو سفارش قطعی مجموع مشتق‌شده را تغذیه می‌کنند؛ نما را خراب کن و منبع بازیابی را انتخاب کن.'),
    B('The source log retains both committed events. Rebuild folds into a fresh projection and swaps it in; replaying into an existing counter would require deduplication.', 'لاگ مرجع هر دو رویداد ثبت‌شده را نگه می‌دارد؛ بازسازی در نمای تازه انجام و جایگزین می‌شود؛ replay در شمارندهٔ موجود به حذف تکرار نیاز دارد.'),
    [B('Authoritative events', 'رویدادهای مرجع'),B('Projection builder', 'سازندهٔ نما'),B('Derived total', 'مجموع مشتق‌شده')],
    ()=>({events:[10,20],total:30,source:null,replayed:0}),[
      A('corrupt',B('Lose derived state', 'از دست‌دادن نمای مشتق‌شده'),at(0),s=>{s.total=0;s.stage=1;say(s,'The projection is empty; authoritative events remain untouched.','نما خالی است؛ رویدادهای مرجع هنوز سالم‌اند.',2,2);}),
      A('source',B('Rebuild from source log', 'بازسازی از لاگ مرجع'),at(1),s=>{s.source='log';s.stage=2;say(s,'Create a new empty projection and read the authoritative events.','نمای خالی تازه بساز و رویدادهای مرجع را بخوان.',0,1);}),
      A('view',B('Copy the empty projection', 'کپی نمای خالی'),at(1),s=>{s.source='view';s.stage=3;say(s,'Copying a broken derivative cannot recover the missing facts. The source is still available.','کپی مشتق خراب حقایق گم‌شده را برنمی‌گرداند؛ مرجع هنوز موجود است.',2,1);}),
      A('event',B('Replay next source event', 'بازپخش رویداد بعدی مرجع'),s=>s.stage===2&&s.replayed<s.events.length,s=>{s.total+=s.events[s.replayed++];if(s.replayed===s.events.length)s.stage=3;say(s,`Folded ${s.replayed}/2 events; total=${s.total}. Rebuild is complete only after the retained source is consumed.`,`${s.replayed} از ۲ رویداد اعمال شد؛ total=${s.total}. بازسازی پس از مصرف کامل مرجع نگه‌داری‌شده تمام می‌شود.`,0,2);})
    ],s=>[`amounts=[${s.events}]`,`source=${s.source||'∅'}\nreplayed=${s.replayed}/2`,`total=${s.total}`]);

  add('privacy',B('Can a restore resurrect deleted data?', 'آیا restore دادهٔ حذف‌شده را برمی‌گرداند؟'),
    B('Revoke consent and delete a profile, then restore an older backup.', 'رضایت را پس بگیر و پروفایل را حذف کن؛ بعد backup قدیمی را برگردان.'),
    B('A local engineering model, not a legal compliance assessment. A durable deletion ledger survives this restore and is applied before restored data is served.', 'مدل مهندسی محلی است و ارزیابی انطباق قانونی نیست. دفتر حذف پایدار از این restore جان سالم می‌برد و پیش از سرویس‌دهی دادهٔ بازیابی‌شده اعمال می‌شود.'),
    [B('Consent / deletion ledger', 'رضایت / دفتر حذف'),B('Live profile', 'پروفایل فعال'),B('Old backup', 'backup قدیمی')],
    ()=>({guard:false,consent:true,tombstone:false,live:true,backup:true}),[
      A('naive',B('Restore without deletion ledger', 'restore بدون دفتر حذف'),at(0),s=>{s.stage=1;say(s,'An old backup can contain a profile that was deleted later.','backup قدیمی می‌تواند پروفایلی داشته باشد که بعداً حذف شده است.');}),
      A('guard',B('Retain and enforce deletion ledger', 'حفظ و اعمال دفتر حذف'),at(0),s=>{s.guard=true;s.stage=1;say(s,'Keep a durable deletion marker outside the restored snapshot.','نشانگر حذف پایدار را خارج از snapshot بازیابی‌شده نگه دار.');}),
      A('delete',B('Revoke consent and delete', 'پس‌گرفتن رضایت و حذف'),at(1),s=>{s.consent=false;s.live=false;s.tombstone=s.guard;s.stage=2;say(s,'Live profile deleted. The older backup still contains it.','پروفایل فعال حذف شد؛ backup قدیمی هنوز آن را دارد.',0,1);}),
      A('restore',B('Restore old backup', 'بازیابی backup قدیمی'),at(2),s=>{s.live=s.backup&&!s.tombstone;s.stage=3;say(s,s.live?'The restore resurrected the profile despite revoked consent. A deletion must propagate across restore paths.':'The restore consulted the retained deletion ledger before serving; the profile remains absent.',s.live?'restore با وجود لغو رضایت پروفایل را برگرداند؛ حذف باید مسیر بازیابی را هم پوشش دهد.':'restore پیش از سرویس‌دهی دفتر حذف را بررسی کرد؛ پروفایل همچنان حذف‌شده ماند.',2,1);})
    ],s=>[`consent=${s.consent}\ndeleted-ID=${s.tombstone}`,`profile=${s.live?'present':'absent'}`,`profile=${s.backup?'present':'absent'}\nsnapshot=before deletion`]);

  add('olap',B('A report meets checkout', 'گزارش سنگین در برابر پرداخت'),
    B('Decide where the heavy sales report runs, start it, then place an order.', 'تصمیم بگیر گزارش سنگین فروش کجا اجرا شود؛ آن را شروع کن و بعد یک سفارش ثبت کن.'),
    B('The report scans every order. On the primary it competes with checkout for the same resources; a warehouse copy isolates it but is as old as the last ETL run.', 'گزارش همهٔ سفارش‌ها را می‌خواند. روی primary با checkout سر منابع مشترک رقابت می‌کند؛ نسخهٔ warehouse جدا است ولی به اندازهٔ آخرین ETL قدیمی است.'),
    [B('Report location', 'محل گزارش'),B('Report job', 'کار گزارش'),B('Checkout', 'پرداخت')],
    ()=>({mode:null,reportOn:false,checkout:null,fresh:false}),[
      A('primary',B('Run on the primary database', 'اجرا روی دیتابیس اصلی'),at(0),s=>{s.mode='primary';s.stage=1;say(s,'The report will read the live OLTP tables.','گزارش جدول‌های زندهٔ OLTP را می‌خواند.');}),
      A('warehouse',B('Run on a warehouse copy', 'اجرا روی نسخهٔ warehouse'),at(0),s=>{s.mode='warehouse';s.stage=1;say(s,'The report will read last night copy.','گزارش نسخهٔ دیشب را می‌خواند.');}),
      A('report',B('Start the report', 'شروع گزارش'),at(1),s=>{s.reportOn=true;s.stage=2;say(s,'A full scan is running. Now a customer pays.','یک اسکن کامل در حال اجراست؛ حالا مشتری پرداخت می‌کند.',0,1);}),
      A('checkout',B('Place an order', 'ثبت سفارش'),at(2),s=>{s.checkout=s.mode==='primary'?'slow':'fast';s.stage=3;say(s,s.checkout==='slow'?'The order waited behind the scan: analytics hurt the user-facing path.':'The order was unaffected; the report used another machine.',s.checkout==='slow'?'سفارش پشت اسکن ماند؛ تحلیل مسیر کاربر را کند کرد.':'سفارش تحت تأثیر نبود؛ گزارش روی ماشین دیگری بود.',1,2);}),
      A('etl',B('Check how fresh the report is', 'تازگی گزارش را بسنج'),at(3),s=>{s.fresh=s.mode==='primary';s.stage=4;say(s,s.fresh?'The report saw live data, at the price shown in checkout.':'The report does not contain the order just placed until the next ETL load.',s.fresh?'گزارش داده زنده دید، با هزینه‌ای که در checkout دیدی.':'گزارش سفارش تازه را ندارد تا بارگذاری بعدی ETL.',1,0);})
    ],s=>[`mode=${s.mode||'?'}`,`report=${s.reportOn?'running':'idle'}\nfresh=${s.stage>=4?s.fresh:'?'}`,`checkout=${s.checkout||'∅'}`]);

  add('fanout',B('One post, many followers', 'یک پست، چند دنبال‌کننده'),
    B('Choose when the timeline is assembled, publish a post, open a timeline, then grow the audience.', 'انتخاب کن timeline کی ساخته شود؛ پست منتشر کن، timeline را باز کن و بعد مخاطب را زیاد کن.'),
    B('Fan-out on write copies the post into each follower timeline. Fan-out on read stores it once and merges at read time. Costs are counted in operations, not milliseconds.', 'fan-out هنگام نوشتن پست را در timeline هر دنبال‌کننده کپی می‌کند؛ fan-out هنگام خواندن یک بار ذخیره می‌کند و هنگام خواندن ادغام می‌کند. هزینه با تعداد عملیات شمرده می‌شود نه میلی‌ثانیه.'),
    [B('Followers', 'دنبال‌کننده‌ها'),B('Write path', 'مسیر نوشتن'),B('Read path', 'مسیر خواندن')],
    ()=>({mode:null,followers:3,writes:0,reads:0}),[
      A('onwrite',B('Fan out on write', 'fan-out هنگام نوشتن'),at(0),s=>{s.mode='write';s.stage=1;say(s,'Each post will be copied to every follower timeline.','هر پست در timeline همهٔ دنبال‌کننده‌ها کپی می‌شود.');}),
      A('onread',B('Merge on read', 'ادغام هنگام خواندن'),at(0),s=>{s.mode='read';s.stage=1;say(s,'A post is stored once; timelines are merged when opened.','پست یک بار ذخیره می‌شود و timeline هنگام باز شدن ادغام می‌شود.');}),
      A('post',B('Publish a post', 'انتشار پست'),at(1),s=>{s.writes=s.mode==='write'?s.followers:1;s.stage=2;say(s,`The post cost ${s.writes} write(s).`,`این پست ${s.writes} نوشتن هزینه داشت.`,0,1);}),
      A('open',B('Open one timeline', 'باز کردن یک timeline'),at(2),s=>{s.reads=s.mode==='write'?1:s.followers;s.stage=3;say(s,`Opening a timeline cost ${s.reads} lookup(s).`,`باز کردن timeline ${s.reads} lookup هزینه داشت.`,1,2);}),
      A('celebrity',B('Account grows to 1000 followers', 'حساب به ۱۰۰۰ دنبال‌کننده می‌رسد'),at(3),s=>{s.followers=1000;s.writes=s.mode==='write'?1000:1;s.reads=s.mode==='write'?1:1000;s.stage=4;say(s,s.mode==='write'?'One post now costs 1000 writes; reads stayed cheap.':'Writes stayed cheap; every timeline open now merges 1000 sources.',s.mode==='write'?'یک پست حالا ۱۰۰۰ نوشتن می‌خواهد؛ خواندن ارزان ماند.':'نوشتن ارزان ماند؛ هر بار باز کردن timeline ۱۰۰۰ منبع را ادغام می‌کند.',1,2);})
    ],s=>[`followers=${s.followers}`,`mode=${s.mode||'?'}\nper post=${s.writes} writes`,`per open=${s.reads} lookups`]);

  add('eventlog',B('Fix a wrong fee after the fact', 'اصلاح کارمزد اشتباه بعد از وقوع'),
    B('Store the account as a balance or as events, charge a fee by mistake, then correct the rule.', 'حساب را به‌صورت موجودی یا رویداد ذخیره کن، کارمزد را اشتباهی کم کن و بعد قاعده را اصلاح کن.'),
    B('Events are append-only facts and the balance is derived by replay. A stored balance keeps only the latest result.', 'رویدادها واقعیت‌های append-only هستند و موجودی با بازپخش به‌دست می‌آید. موجودی ذخیره‌شده فقط آخرین نتیجه را نگه می‌دارد.'),
    [B('Stored history', 'تاریخچهٔ ذخیره‌شده'),B('Current balance', 'موجودی فعلی'),B('After the fix', 'بعد از اصلاح')],
    ()=>({mode:null,events:[],balance:0,fixed:null}),[
      A('state',B('Store only the balance', 'فقط موجودی ذخیره شود'),at(0),s=>{s.mode='state';s.stage=1;say(s,'Each change overwrites the number.','هر تغییر عدد را بازنویسی می‌کند.');}),
      A('events',B('Store events', 'ذخیرهٔ رویدادها'),at(0),s=>{s.mode='events';s.stage=1;say(s,'Each change is appended as a fact.','هر تغییر به‌صورت یک واقعیت اضافه می‌شود.');}),
      A('ops',B('Deposit 100, then a buggy fee of 30', 'واریز ۱۰۰ و کارمزد اشتباه ۳۰'),at(1),s=>{s.balance=70;if(s.mode==='events')s.events=['deposit 100','fee 30 (bug)'];s.stage=2;say(s,'The balance is 70. The fee rule was wrong: it should have been 0.','موجودی ۷۰ است. قاعدهٔ کارمزد اشتباه بود و باید صفر می‌بود.',0,1);}),
      A('fix',B('Correct the rule and recompute', 'اصلاح قاعده و محاسبهٔ دوباره'),at(2),s=>{s.fixed=s.mode==='events'?100:'?';s.stage=3;say(s,s.mode==='events'?'Replaying the facts with the fixed rule gives 100.':'Only 70 remains. Without the history you cannot tell what the right value was.',s.mode==='events'?'بازپخش واقعیت‌ها با قاعدهٔ درست ۱۰۰ می‌دهد.':'فقط ۷۰ مانده است؛ بدون تاریخچه نمی‌دانی مقدار درست چه بوده.',1,2);})
    ],s=>[s.events.length?s.events.join('\n'):(s.mode==='state'?'no history':'∅'),`balance=${s.balance}`,`balance=${s.fixed===null?'∅':s.fixed}`]);

  add('scan',B('Find the latest value of a key', 'پیدا کردن آخرین مقدار یک کلید'),
    B('Append four writes to a log, then read key k with and without an index.', 'چهار نوشتن را به log اضافه کن و کلید k را با و بدون index بخوان.'),
    B('A log only appends, so a key may appear many times and the last entry wins. A hash index keeps the offset of the latest entry for each key.', 'log فقط اضافه می‌کند؛ پس یک کلید چند بار ظاهر می‌شود و آخرین رکورد برنده است. hash index آفست آخرین رکورد هر کلید را نگه می‌دارد.'),
    [B('Append-only log', 'log فقط‌افزودنی'),B('Hash index', 'hash index'),B('Lookup of k', 'جست‌وجوی k')],
    ()=>({indexed:null,log:[],index:null,reads:0,value:null}),[
      A('noindex',B('No index', 'بدون index'),at(0),s=>{s.indexed=false;s.stage=1;say(s,'Reads must scan the log.','خواندن باید log را اسکن کند.');}),
      A('hash',B('Keep a hash index', 'نگه‌داشتن hash index'),at(0),s=>{s.indexed=true;s.stage=1;say(s,'Every write also updates an in-memory key to offset map.','هر نوشتن نگاشت کلید به آفست را در حافظه هم به‌روز می‌کند.');}),
      A('write',B('Write k=1, k=2, j=9, k=3', 'نوشتن k=1، k=2، j=9، k=3'),at(1),s=>{s.log=['k=1','k=2','j=9','k=3'];if(s.indexed)s.index={k:3,j:2};s.stage=2;say(s,'The log holds four records; k appears three times.','log چهار رکورد دارد و k سه بار آمده است.',0,1);}),
      A('get',B('Get k', 'خواندن k'),at(2),s=>{s.reads=s.indexed?1:s.log.length;s.value=3;s.stage=3;say(s,`Found k=3 after reading ${s.reads} record(s). The newest entry wins either way.`,`k=3 پس از خواندن ${s.reads} رکورد پیدا شد؛ در هر دو حالت جدیدترین رکورد برنده است.`,1,2);})
    ],s=>[s.log.length?s.log.join('\n'):'∅',s.index?JSON.stringify(s.index):(s.indexed===false?'none':'∅'),`k=${s.value??'∅'}\nrecords read=${s.reads}`]);

  add('rolling',B('Add a field during a rolling upgrade', 'افزودن فیلد در حین rolling upgrade'),
    B('The new reader is deployed before old records are rewritten. Choose how the new field is declared.', 'خوانندهٔ جدید پیش از بازنویسی رکوردهای قدیمی deploy شده است. نحوهٔ تعریف فیلد جدید را انتخاب کن.'),
    B('Old stored records have no tier field. A required field makes the new reader reject them; an optional field with a default keeps them readable.', 'رکوردهای قدیمی فیلد tier ندارند. فیلد اجباری خوانندهٔ جدید را روی آن‌ها شکست می‌دهد؛ فیلد اختیاری با مقدار پیش‌فرض آن‌ها را خواندنی نگه می‌دارد.'),
    [B('Old record (v1)', 'رکورد قدیمی v1'),B('New schema (v2)', 'schema جدید v2'),B('Read result', 'نتیجهٔ خواندن')],
    ()=>({schema:null,result:null}),[
      A('required',B('tier is required', 'tier اجباری است'),at(0),s=>{s.schema='required';s.stage=1;say(s,'Readers must find tier in every record.','خواننده باید tier را در هر رکورد پیدا کند.');}),
      A('optional',B('tier is optional, default basic', 'tier اختیاری با پیش‌فرض basic'),at(0),s=>{s.schema='optional';s.stage=1;say(s,'A missing tier becomes basic.','نبود tier به basic تبدیل می‌شود.');}),
      A('read',B('Read the old record', 'خواندن رکورد قدیمی'),at(1),s=>{s.result=s.schema==='required'?'error: missing tier':'{id:1, tier:basic}';s.stage=2;say(s,s.schema==='required'?'Decoding failed: every old record is now unreadable until it is rewritten.':'Decoding worked: old data and new code coexist during the upgrade.',s.schema==='required'?'decode شکست خورد؛ همهٔ رکوردهای قدیمی تا بازنویسی خواندنی نیستند.':'decode موفق شد؛ داده قدیمی و کد جدید هنگام ارتقا کنار هم کار می‌کنند.',0,2);})
    ],s=>['{id:1}',`tier: ${s.schema||'?'}`,s.result||'∅']);

  add('rebalance',B('Add a fourth node', 'افزودن گره چهارم'),
    B('Twelve keys live on three nodes. Choose how keys map to nodes, then add a node.', 'دوازده کلید روی سه گره هستند. نحوهٔ نگاشت کلید به گره را انتخاب کن و گره جدید اضافه کن.'),
    B('Keys 0..11. Mod-N uses key mod node-count. Fixed partitions keep 12 partitions and move whole partitions to the new node.', 'کلیدهای ۰ تا ۱۱. روش mod-N از key mod تعداد گره استفاده می‌کند؛ پارتیشن ثابت ۱۲ پارتیشن نگه می‌دارد و پارتیشن‌های کامل را به گره جدید می‌دهد.'),
    [B('Before', 'قبل'),B('After', 'بعد'),B('Data moved', 'داده جابه‌جاشده')],
    ()=>({scheme:null,nodes:3,moved:0}),[
      A('mod',B('node = key mod N', 'گره = key mod N'),at(0),s=>{s.scheme='mod';s.stage=1;say(s,'The node count is part of every key location.','تعداد گره در محل هر کلید دخالت دارد.');}),
      A('fixed',B('Fixed partitions', 'پارتیشن ثابت'),at(0),s=>{s.scheme='fixed';s.stage=1;say(s,'Partitions are assigned to nodes; the key to partition map never changes.','پارتیشن‌ها به گره‌ها اختصاص دارند و نگاشت کلید به پارتیشن ثابت می‌ماند.');}),
      A('add',B('Add node 4', 'افزودن گره ۴'),at(1),s=>{let m=0;for(let k=0;k<12;k++)if(s.scheme==='mod'&&k%3!==k%4)m++;if(s.scheme==='fixed')m=3;s.nodes=4;s.moved=m;s.stage=2;say(s,`${m} of 12 keys moved.`,`${m} کلید از ۱۲ کلید جابه‌جا شد.`,0,2);})
    ],s=>[`scheme=${s.scheme||'?'}\nnodes=3\n4 keys each`,`nodes=${s.nodes}`,`moved=${s.moved}/12`]);

  add('dirty',B('Read a transfer that never happened', 'خواندن انتقالی که هرگز رخ نداد'),
    B('A transaction debits an account. Read it before it finishes, then roll it back.', 'یک تراکنش از حساب کم می‌کند. پیش از پایانش بخوان و بعد آن را rollback کن.'),
    B('The account starts at 100. Read uncommitted shows in-flight writes; read committed shows only committed values.', 'حساب با ۱۰۰ شروع می‌شود. read uncommitted نوشتن در حال انجام را نشان می‌دهد و read committed فقط مقدار ثبت‌شده را.'),
    [B('Committed value', 'مقدار ثبت‌شده'),B('Transaction T1', 'تراکنش T1'),B('Reader', 'خواننده')],
    ()=>({level:null,balance:100,temp:null,seen:null}),[
      A('ru',B('Read uncommitted', 'read uncommitted'),at(0),s=>{s.level='uncommitted';s.stage=1;say(s,'Readers may see uncommitted changes.','خواننده‌ها ممکن است تغییرهای ثبت‌نشده را ببینند.');}),
      A('rc',B('Read committed', 'read committed'),at(0),s=>{s.level='committed';s.stage=1;say(s,'Readers see only committed values.','خواننده‌ها فقط مقدار ثبت‌شده را می‌بینند.');}),
      A('debit',B('T1 debits 50, not committed', 'T1 مبلغ ۵۰ کم می‌کند، ثبت نشده'),at(1),s=>{s.temp=50;s.stage=2;say(s,'T1 wrote 50 but has not committed.','T1 مقدار ۵۰ را نوشت ولی ثبت نکرده است.',0,1);}),
      A('read',B('Read the account', 'خواندن حساب'),at(2),s=>{s.seen=s.level==='uncommitted'?s.temp:s.balance;s.stage=3;say(s,`The reader saw ${s.seen}.`,`خواننده ${s.seen} را دید.`,1,2);}),
      A('abort',B('Roll back T1', 'rollback تراکنش T1'),at(3),s=>{s.temp=null;s.stage=4;say(s,s.seen===50?'The reader acted on 50, a value that never existed: a dirty read.':'Nothing the reader saw was undone; the balance is still 100.',s.seen===50?'خواننده بر اساس ۵۰ تصمیم گرفت، مقداری که هرگز وجود نداشت: dirty read.':'چیزی که خواننده دید لغو نشد؛ موجودی هنوز ۱۰۰ است.',1,0);})
    ],s=>[`balance=${s.balance}`,`pending=${s.temp??'∅'}`,`read=${s.seen??'∅'}\nlevel=${s.level||'?'}`]);

  add('fencing',B('A paused client wakes up with an old lock', 'کلاینت متوقف‌شده با قفل قدیمی بیدار می‌شود'),
    B('Client A takes a lease, freezes, loses it to B, then wakes up and writes. Decide whether storage checks tokens.', 'کلاینت A لیز می‌گیرد، متوقف می‌شود، آن را به B می‌دهد و بعد بیدار می‌شود و می‌نویسد. تصمیم بگیر storage توکن را بررسی کند یا نه.'),
    B('Each lock grant carries a rising token. A client does not know its lease expired while paused. Storage with fencing rejects tokens lower than the highest it has seen.', 'هر قفل یک توکن افزایشی دارد. کلاینت متوقف نمی‌داند لیزش تمام شده است. storage با fencing توکن کمتر از بیشترین توکن دیده‌شده را رد می‌کند.'),
    [B('Lock service', 'سرویس قفل'),B('Client A', 'کلاینت A'),B('Storage', 'storage')],
    ()=>({fence:null,holder:'none',value:'init',max:0,rejected:false}),[
      A('plain',B('Storage ignores tokens', 'storage توکن را نادیده می‌گیرد'),at(0),s=>{s.fence=false;s.stage=1;say(s,'Any write is accepted.','هر نوشتن پذیرفته می‌شود.');}),
      A('fence',B('Storage checks tokens', 'storage توکن را بررسی می‌کند'),at(0),s=>{s.fence=true;s.stage=1;say(s,'Writes with a stale token are refused.','نوشتن با توکن قدیمی رد می‌شود.');}),
      A('lockA',B('A acquires the lock (token 33)', 'A قفل را می‌گیرد (توکن ۳۳)'),at(1),s=>{s.holder='A (33)';s.stage=2;say(s,'A believes it is the holder.','A باور دارد دارندهٔ قفل است.',0,1);}),
      A('pause',B('A freezes; B gets token 34 and writes', 'A متوقف می‌شود؛ B توکن ۳۴ می‌گیرد و می‌نویسد'),at(2),s=>{s.holder='B (34)';s.value='B';s.max=34;s.stage=3;say(s,'The lease expired while A was paused. B wrote with token 34.','لیز در توقف A تمام شد و B با توکن ۳۴ نوشت.',0,2);}),
      A('wake',B('A wakes up and writes with token 33', 'A بیدار می‌شود و با توکن ۳۳ می‌نویسد'),at(3),s=>{if(s.fence){s.rejected=true;}else{s.value='A';}s.stage=4;say(s,s.fence?'Storage rejected token 33: B data is safe.':'Storage accepted the stale write and overwrote B: corruption.',s.fence?'storage توکن ۳۳ را رد کرد و داده B سالم ماند.':'storage نوشتن قدیمی را پذیرفت و B را بازنویسی کرد: خرابی داده.',1,2);})
    ],s=>[`holder=${s.holder}`,s.stage>=4?(s.rejected?'write refused':'write sent'):(s.stage>=3?'frozen':'idle'),`value=${s.value}\nhighest token=${s.max}`]);

  add('lamport',B('Which write came later?', 'کدام نوشتن بعدتر بود؟'),
    B('Node B writes after receiving node A message, but its wall clock runs 5 seconds behind. Pick the ordering rule.', 'گره B بعد از دریافت پیام گره A می‌نویسد ولی ساعت دیواری‌اش ۵ ثانیه عقب است. قاعدهٔ ترتیب را انتخاب کن.'),
    B('Wall-clock timestamps compare unsynchronized clocks. A Lamport counter on B becomes max(own, received) plus one, so a causal successor always gets a larger number.', 'timestamp ساعت دیواری ساعت‌های همگام‌نشده را مقایسه می‌کند. شمارندهٔ Lamport در B برابر max(شمارندهٔ خودش، دریافتی) به‌علاوهٔ یک می‌شود؛ پس جانشین علّی همیشه عدد بزرگ‌تری دارد.'),
    [B('Write v1 on A', 'نوشتن v1 در A'),B('Write v2 on B', 'نوشتن v2 در B'),B('Winner', 'برنده')],
    ()=>({rule:null,a:null,b:null,winner:null}),[
      A('wall',B('Last write wins by wall clock', 'برنده با ساعت دیواری'),at(0),s=>{s.rule='wall';s.stage=1;say(s,'The larger timestamp wins.','timestamp بزرگ‌تر برنده است.');}),
      A('lamport',B('Order by Lamport counters', 'ترتیب با شمارندهٔ Lamport'),at(0),s=>{s.rule='lamport';s.stage=1;say(s,'The larger logical counter wins.','شمارندهٔ منطقی بزرگ‌تر برنده است.');}),
      A('a',B('A writes v1 and sends it to B', 'A مقدار v1 را می‌نویسد و برای B می‌فرستد'),at(1),s=>{s.a=s.rule==='wall'?100:1;s.stage=2;say(s,`v1 gets timestamp ${s.a}.`,`v1 timestamp ${s.a} می‌گیرد.`,0,1);}),
      A('b',B('B reads v1, then writes v2', 'B مقدار v1 را می‌بیند و v2 را می‌نویسد'),at(2),s=>{s.b=s.rule==='wall'?95:2;s.stage=3;say(s,`v2 gets timestamp ${s.b}, even though it happened after v1.`,`v2 با اینکه بعد از v1 رخ داد timestamp ${s.b} گرفت.`,1,1);}),
      A('merge',B('Resolve the conflict', 'حل تعارض'),at(3),s=>{s.winner=s.b>s.a?'v2':'v1';s.stage=4;say(s,s.winner==='v2'?'v2 wins: the causally later write survived.':'v1 wins: the causally later write v2 was silently discarded.',s.winner==='v2'?'v2 برنده شد؛ نوشتن بعدی از نظر علّی حفظ شد.':'v1 برنده شد؛ v2 که از نظر علّی بعدتر بود بی‌صدا دور ریخته شد.',2,0);})
    ],s=>[`v1 ts=${s.a??'∅'}`,`v2 ts=${s.b??'∅'}\nrule=${s.rule||'?'}`,`winner=${s.winner||'∅'}`]);

  add('combiner',B('Shrink the shuffle', 'کوچک‌کردن shuffle'),
    B('A mapper emits word counts. Choose whether it pre-aggregates locally before data crosses the network.', 'یک mapper شمارش کلمه‌ها را تولید می‌کند. انتخاب کن پیش از عبور از شبکه محلی جمع کند یا نه.'),
    B('One mapper sees a a a a b b. A combiner merges identical keys locally, which is safe because addition is associative.', 'یک mapper دنباله a a a a b b را می‌بیند. combiner کلیدهای یکسان را محلی جمع می‌کند و چون جمع شرکت‌پذیر است امن است.'),
    [B('Mapper output', 'خروجی mapper'),B('Shuffle', 'shuffle'),B('Reducer result', 'نتیجهٔ reducer')],
    ()=>({combine:null,emitted:0,sent:0,result:null}),[
      A('plain',B('No combiner', 'بدون combiner'),at(0),s=>{s.combine=false;s.stage=1;say(s,'Every pair goes to the reducer.','هر جفت به reducer می‌رود.');}),
      A('combine',B('Combine locally', 'جمع محلی'),at(0),s=>{s.combine=true;s.stage=1;say(s,'Equal keys are merged before sending.','کلیدهای برابر پیش از ارسال ادغام می‌شوند.');}),
      A('map',B('Run the mapper', 'اجرای mapper'),at(1),s=>{s.emitted=6;s.stage=2;say(s,'The mapper emitted six pairs.','mapper شش جفت تولید کرد.',0,1);}),
      A('shuffle',B('Shuffle to the reducer', 'shuffle به reducer'),at(2),s=>{s.sent=s.combine?2:6;s.stage=3;say(s,`${s.sent} pair(s) crossed the network.`,`${s.sent} جفت از شبکه عبور کرد.`,1,2);}),
      A('reduce',B('Reduce', 'reduce'),at(3),s=>{s.result='a=4, b=2';s.stage=4;say(s,'Same answer either way; the combiner only saved network traffic.','پاسخ در هر دو حالت یکی است؛ combiner فقط ترافیک شبکه را کم کرد.',2,2);})
    ],s=>[`pairs emitted=${s.emitted}`,`pairs sent=${s.sent}\ncombiner=${s.combine===null?'?':s.combine}`,s.result||'∅']);

  add('logbroker',B('A new consumer joins late', 'مصرف‌کنندهٔ جدید دیر می‌رسد'),
    B('Choose a queue or a log, publish three messages, let consumer 1 read them, then add consumer 2.', 'صف یا log را انتخاب کن، سه پیام منتشر کن، بگذار مصرف‌کنندهٔ ۱ آن‌ها را بخواند و بعد مصرف‌کنندهٔ ۲ را اضافه کن.'),
    B('A queue deletes a message once it is acknowledged. A log retains it and each consumer tracks its own offset.', 'صف پیام را بعد از ack حذف می‌کند. log پیام را نگه می‌دارد و هر مصرف‌کننده offset خودش را دارد.'),
    [B('Broker', 'broker'),B('Consumer 1', 'مصرف‌کنندهٔ ۱'),B('Consumer 2', 'مصرف‌کنندهٔ ۲')],
    ()=>({kind:null,msgs:[],c1:[],c2:[]}),[
      A('queue',B('Message queue', 'صف پیام'),at(0),s=>{s.kind='queue';s.stage=1;say(s,'Acknowledged messages are removed.','پیام‌های ack‌شده حذف می‌شوند.');}),
      A('log',B('Log-based broker', 'broker مبتنی بر log'),at(0),s=>{s.kind='log';s.stage=1;say(s,'Messages stay in the log until retention expires.','پیام‌ها تا پایان retention در log می‌مانند.');}),
      A('publish',B('Publish m1, m2, m3', 'انتشار m1، m2، m3'),at(1),s=>{s.msgs=['m1','m2','m3'];s.stage=2;say(s,'Three messages are stored.','سه پیام ذخیره شد.',0,1);}),
      A('consume',B('Consumer 1 reads and acknowledges', 'مصرف‌کنندهٔ ۱ می‌خواند و ack می‌کند'),at(2),s=>{s.c1=[...s.msgs];if(s.kind==='queue')s.msgs=[];s.stage=3;say(s,'Consumer 1 processed all three.','مصرف‌کنندهٔ ۱ هر سه را پردازش کرد.',0,1);}),
      A('join',B('Consumer 2 starts from the beginning', 'مصرف‌کنندهٔ ۲ از ابتدا شروع می‌کند'),at(3),s=>{s.c2=[...s.msgs];s.stage=4;say(s,s.c2.length?'Consumer 2 replayed the history from offset 0.':'Consumer 2 got nothing: the messages were deleted after the first ack.',s.c2.length?'مصرف‌کنندهٔ ۲ تاریخچه را از offset صفر بازپخش کرد.':'مصرف‌کنندهٔ ۲ چیزی نگرفت؛ پیام‌ها پس از ack اول حذف شده بودند.',0,2);})
    ],s=>[`${s.kind||'?'}: [${s.msgs}]`,`[${s.c1}]`,`[${s.c2}]`]);

  add('unique',B('Two people claim the same username', 'دو نفر یک نام کاربری را می‌گیرند'),
    B('Choose how requests are routed, send two claims for alice at once, then process them.', 'مسیر درخواست‌ها را انتخاب کن، دو درخواست همزمان برای alice بفرست و پردازششان کن.'),
    B('Independent services each check their own view and see alice as free. A log partitioned by username puts both claims in one order.', 'سرویس‌های مستقل هر کدام نمای خود را بررسی می‌کنند و alice را آزاد می‌بینند. log پارتیشن‌شده با username هر دو درخواست را در یک ترتیب واحد می‌گذارد.'),
    [B('Claim 1', 'درخواست ۱'),B('Claim 2', 'درخواست ۲'),B('Outcome', 'نتیجه')],
    ()=>({route:null,sent:false,results:[]}),[
      A('split',B('Each service checks its own copy', 'هر سرویس نمای خودش را بررسی می‌کند'),at(0),s=>{s.route='split';s.stage=1;say(s,'No shared order for the two claims.','برای دو درخواست ترتیب مشترکی نیست.');}),
      A('partition',B('Partition the log by username', 'پارتیشن‌بندی log با username'),at(0),s=>{s.route='partition';s.stage=1;say(s,'Both claims go to the same partition.','هر دو درخواست به یک پارتیشن می‌روند.');}),
      A('send',B('Send both claims', 'ارسال هر دو درخواست'),at(1),s=>{s.sent=true;s.stage=2;say(s,'Both claims are in flight.','هر دو درخواست در راه هستند.',0,1);}),
      A('process',B('Process', 'پردازش'),at(2),s=>{s.results=s.route==='split'?['accepted','accepted']:['accepted','rejected'];s.stage=3;say(s,s.route==='split'?'Both succeeded: the uniqueness rule broke.':'The second claim saw the first and was rejected.',s.route==='split'?'هر دو موفق شدند و یکتایی نقض شد.':'درخواست دوم اولی را دید و رد شد.',1,2);})
    ],s=>[s.sent?'claim alice':'∅',s.sent?'claim alice':'∅',s.results.length?s.results.join(' / '):'∅']);

  add('feedback',B('Patrols follow the data they create', 'گشت‌ها دادهٔ خودشان را می‌سازند'),
    B('Two districts have the same real crime. Choose the patrol policy and run two rounds.', 'دو منطقه جرم واقعی یکسان دارند. سیاست گشت را انتخاب کن و دو دور اجرا کن.'),
    B('Recorded incidents start at A=6, B=5, while real crime is equal. You only record what you patrol. The top policy patrols the higher count; the audit policy splits patrols.', 'رخدادهای ثبت‌شده با A=۶ و B=۵ شروع می‌شوند ولی جرم واقعی برابر است. فقط جایی را ثبت می‌کنی که گشت می‌زنی. سیاست top به منطقهٔ پرشمارتر می‌رود و audit گشت را تقسیم می‌کند.'),
    [B('Recorded incidents', 'رخدادهای ثبت‌شده'),B('Policy', 'سیاست'),B('Real crime', 'جرم واقعی')],
    ()=>({policy:null,rec:[6,5],round:0}),[
      A('top',B('Patrol the higher count', 'گشت در منطقهٔ پرشمارتر'),at(0),s=>{s.policy='top';s.stage=1;say(s,'All patrols go where the data is highest.','همهٔ گشت‌ها به جایی می‌روند که داده بیشتر است.');}),
      A('audit',B('Split patrols evenly', 'تقسیم برابر گشت'),at(0),s=>{s.policy='audit';s.stage=1;say(s,'Both districts get coverage.','هر دو منطقه پوشش می‌گیرند.');}),
      A('round',B('Run a round', 'اجرای یک دور'),s=>s.stage>=1&&s.stage<3,s=>{if(s.policy==='top'){s.rec[s.rec[0]>=s.rec[1]?0:1]+=5;}else{s.rec[0]+=3;s.rec[1]+=3;}s.round++;s.stage++;say(s,`Recorded A=${s.rec[0]}, B=${s.rec[1]}; real crime is still equal.`,`ثبت‌شده A=${s.rec[0]} و B=${s.rec[1]}؛ جرم واقعی هنوز برابر است.`,0,1);})
    ],s=>[`A=${s.rec[0]}  B=${s.rec[1]}`,`${s.policy||'?'}\nround=${s.round}`,'A=5  B=5']);


  add('rpc',B('A call that can disappear', 'فراخوانی که می‌تواند گم شود'),
    B('Call the same function in-process, then as a remote service, and let something fail.', 'یک تابع را یک بار داخل همان پردازش و یک بار از راه شبکه صدا بزن و بگذار چیزی خراب شود.'),
    B('An in-process call fails together with its caller. A network call can fail between the two machines, leaving the caller without knowing whether the work happened.', 'فراخوانی درون‌پردازشی همراه فراخواننده می‌شکند. فراخوانی شبکه‌ای بین دو ماشین می‌تواند خراب شود و فراخواننده نمی‌داند کار انجام شده یا نه.'),
    [B('Caller', 'فراخواننده'),B('Call path', 'مسیر فراخوانی'),B('Callee', 'فراخوانده')],
    ()=>({mode:null,outcome:null,done:false}),[
      A('local',B('In-process call', 'فراخوانی داخل پردازش'),at(0),s=>{s.mode='local';s.stage=1;say(s,'Caller and callee share one process.','فراخواننده و فراخوانده یک پردازش مشترک دارند.');}),
      A('remote',B('Remote call over the network', 'فراخوانی از راه شبکه'),at(0),s=>{s.mode='remote';s.stage=1;say(s,'Caller and callee run on different machines.','فراخواننده و فراخوانده روی دو ماشین جدا هستند.');}),
      A('call',B('Call charge(10)', 'صدا زدن charge(10)'),at(1),s=>{s.done=true;s.outcome='ok';s.stage=2;say(s,'The call succeeded.','فراخوانی موفق شد.',0,2);}),
      A('fail',B('Break something during the call', 'خراب‌کردن چیزی هنگام فراخوانی'),at(2),s=>{s.outcome=s.mode==='local'?'both crashed together':'timeout: did it run?';s.stage=3;say(s,s.mode==='local'?'Caller and callee died together, so there is no doubt about the state.':'The reply was lost. The work may or may not have happened: the caller cannot tell.',s.mode==='local'?'هر دو با هم مردند و در وضعیت ابهامی نیست.':'پاسخ گم شد. کار شاید انجام شده باشد و شاید نه؛ فراخواننده نمی‌داند.',1,0);})
    ],s=>['charge(10)',`path=${s.mode||'?'}`,`work=${s.done?'ran':'—'}\nresult=${s.outcome||'∅'}`]);

  add('tail',B('The average hides the slow user', 'میانگین کاربر کند را پنهان می‌کند'),
    B('Ten requests: nine take 100 ms and one takes 1000 ms. Pick the metric you alert on.', 'ده درخواست: نُه تا ۱۰۰ میلی‌ثانیه و یکی ۱۰۰۰ میلی‌ثانیه. معیار هشدار را انتخاب کن.'),
    B('Mean = 190 ms; the 99th percentile (nearest rank) = 1000 ms. The alert threshold is 500 ms.', 'میانگین ۱۹۰ میلی‌ثانیه و صدک ۹۹ (نزدیک‌ترین رتبه) ۱۰۰۰ میلی‌ثانیه است. آستانهٔ هشدار ۵۰۰ میلی‌ثانیه.'),
    [B('Requests', 'درخواست‌ها'),B('Metric', 'معیار'),B('Alert', 'هشدار')],
    ()=>({metric:null,value:null,alert:null}),[
      A('mean',B('Alert on the mean', 'هشدار روی میانگین'),at(0),s=>{s.metric='mean';s.stage=1;say(s,'We watch the average latency.','میانگین تأخیر را زیر نظر می‌گیریم.');}),
      A('p99',B('Alert on p99', 'هشدار روی p99'),at(0),s=>{s.metric='p99';s.stage=1;say(s,'We watch the slowest 1%.','کندترین ۱٪ را زیر نظر می‌گیریم.');}),
      A('measure',B('Measure the ten requests', 'اندازه‌گیری ده درخواست'),at(1),s=>{s.value=s.metric==='mean'?190:1000;s.stage=2;say(s,`The ${s.metric} is ${s.value} ms.`,`${s.metric} برابر ${s.value} میلی‌ثانیه است.`,0,1);}),
      A('alert',B('Check the 500 ms threshold', 'بررسی آستانهٔ ۵۰۰'),at(2),s=>{s.alert=s.value>500;s.stage=3;say(s,s.alert?'Alert fires: someone waited a full second.':'No alert, yet one user waited ten times longer than the rest.',s.alert?'هشدار فعال شد؛ یک نفر یک ثانیهٔ کامل منتظر ماند.':'هشداری نیست ولی یک کاربر ده برابر بقیه منتظر ماند.',1,2);})
    ],s=>['9 × 100 ms\n1 × 1000 ms',`${s.metric||'?'} = ${s.value??'∅'} ms`,`alert=${s.alert===null?'∅':s.alert}`]);

  add('hops',B('Friends of friends of friends', 'دوستِ دوستِ دوست'),
    B('Choose join tables or a graph model, then ask for connections two hops away and then any number of hops.', 'جدول join یا مدل گراف را انتخاب کن و بعد ارتباط دو گام دورتر و سپس هر تعداد گام را بپرس.'),
    B('A fixed hop count in SQL is a fixed number of joins. An unknown number of hops needs a recursive query; a graph engine has a native variable-length pattern.', 'تعداد گام ثابت در SQL تعداد ثابتی join است. تعداد گام نامعلوم به پرس‌وجوی بازگشتی نیاز دارد؛ موتور گراف الگوی طول متغیر دارد.'),
    [B('Question', 'پرسش'),B('Storage', 'ذخیره‌سازی'),B('Query shape', 'شکل پرس‌وجو')],
    ()=>({model:null,q:null,shape:null}),[
      A('tables',B('Relational join table', 'جدول رابطه‌ای'),at(0),s=>{s.model='tables';s.stage=1;say(s,'Friendships are rows in a join table.','دوستی‌ها ردیف‌های یک جدول join هستند.');}),
      A('graph',B('Graph model', 'مدل گراف'),at(0),s=>{s.model='graph';s.stage=1;say(s,'People are vertices and friendships are edges.','آدم‌ها رأس و دوستی‌ها یال هستند.');}),
      A('two',B('Exactly 2 hops away', 'دقیقاً ۲ گام دورتر'),at(1),s=>{s.q='2 hops';s.shape=s.model==='tables'?'2 self-joins':'(a)-[:FRIEND*2]->(b)';s.stage=2;say(s,'A fixed depth is easy in both.','عمق ثابت در هر دو آسان است.',0,2);}),
      A('any',B('Any number of hops', 'هر تعداد گام'),at(2),s=>{s.q='any hops';s.shape=s.model==='tables'?'WITH RECURSIVE …':'(a)-[:FRIEND*]->(b)';s.stage=3;say(s,s.model==='tables'?'The depth is unknown, so the query must be recursive: it can no longer be a fixed set of joins.':'The pattern simply states variable length.',s.model==='tables'?'عمق نامعلوم است، پس پرس‌وجو باید بازگشتی باشد و دیگر مجموعهٔ ثابتی از join نیست.':'الگو فقط طول متغیر را می‌گوید.',1,2);})
    ],s=>[s.q||'∅',`model=${s.model||'?'}`,s.shape||'∅']);

  add('btree',B('A page split meets a crash', 'شکستن صفحه و خرابی'),
    B('Insert key 25 into a full page, crash halfway through the split, and recover with or without a WAL.', 'کلید ۲۵ را در صفحهٔ پر وارد کن، وسط شکستن صفحه خرابی ایجاد کن و با WAL یا بدون آن بازیابی کن.'),
    B('The page holds 3 keys. A split writes two leaf pages and then updates the parent. Without a log, a crash between them leaves one page unreachable.', 'ظرفیت صفحه ۳ کلید است. split دو صفحهٔ برگ می‌نویسد و بعد والد را به‌روز می‌کند. بدون لاگ، خرابی بین این دو یک صفحه را غیرقابل‌دسترس می‌کند.'),
    [B('Leaf pages', 'صفحه‌های برگ'),B('Parent page', 'صفحهٔ والد'),B('Lookup of 25', 'جست‌وجوی ۲۵')],
    ()=>({wal:null,pages:['10 20 30'],parent:'—',down:false,found:null}),[
      A('wal',B('Write-ahead log on', 'WAL فعال'),at(0),s=>{s.wal=true;s.stage=1;say(s,'Intended page changes are logged first.','تغییر قصدشده ابتدا در لاگ می‌آید.');}),
      A('nowal',B('No log', 'بدون لاگ'),at(0),s=>{s.wal=false;s.stage=1;say(s,'Pages are overwritten in place.','صفحه‌ها در جا بازنویسی می‌شوند.');}),
      A('insert',B('Insert 25 (split the page)', 'وارد کردن ۲۵ (split)'),at(1),s=>{s.pages=['10 20','25 30'];s.stage=2;say(s,'Both leaves are written; the parent has not been updated yet.','هر دو برگ نوشته شد؛ والد هنوز به‌روز نشده است.',0,1);}),
      A('crash',B('Crash before the parent is updated', 'خرابی پیش از به‌روزرسانی والد'),at(2),s=>{s.down=true;s.stage=3;say(s,'The process stopped mid-split.','پردازش وسط split متوقف شد.',1,1);}),
      A('recover',B('Restart and look up 25', 'راه‌اندازی و جست‌وجوی ۲۵'),at(3),s=>{s.down=false;if(s.wal){s.parent='25 → page 2';s.found=true;}else{s.found=false;}s.stage=4;say(s,s.found?'The log was replayed, the parent now points to the new page and 25 is found.':'The parent never learned about the new page: key 25 is unreachable, the tree is corrupt.',s.found?'لاگ بازپخش شد، والد به صفحهٔ جدید اشاره می‌کند و ۲۵ پیدا می‌شود.':'والد از صفحهٔ جدید خبردار نشد؛ کلید ۲۵ در دسترس نیست و درخت خراب است.',1,2);})
    ],s=>[s.pages.join('\n'),`${s.parent}${s.down?'\nprocess=down':''}`,s.found===null?'∅':(s.found?'found':'NOT FOUND')]);

  add('rename',B('Rename a field with old readers still running', 'تغییر نام فیلد وقتی خوانندهٔ قدیمی هنوز کار می‌کند'),
    B('Choose how fields are identified on the wire, rename name to full_name, then read with an old service.', 'نحوهٔ شناسایی فیلدها روی سیم را انتخاب کن، name را به full_name تغییر بده و با سرویس قدیمی بخوان.'),
    B('By-name encodings carry the field name. Tag-based encodings carry a number, so the name in the schema can change without changing the bytes.', 'کدگذاری بر اساس نام، نام فیلد را حمل می‌کند. کدگذاری بر اساس tag عدد حمل می‌کند؛ پس نام در schema بدون تغییر بایت‌ها عوض می‌شود.'),
    [B('New writer', 'نویسندهٔ جدید'),B('On the wire', 'روی سیم'),B('Old reader result', 'نتیجهٔ خوانندهٔ قدیمی')],
    ()=>({fmt:null,wire:'name: Mina',read:null}),[
      A('byname',B('Fields identified by name', 'شناسایی با نام'),at(0),s=>{s.fmt='name';s.wire='name: Mina';s.stage=1;say(s,'Bytes contain the field name.','بایت‌ها نام فیلد را دارند.');}),
      A('bytag',B('Fields identified by tag number', 'شناسایی با شمارهٔ tag'),at(0),s=>{s.fmt='tag';s.wire='1: Mina';s.stage=1;say(s,'Bytes contain tag 1; the name lives only in the schema.','بایت‌ها tag شمارهٔ ۱ را دارند؛ نام فقط در schema است.');}),
      A('rename',B('Rename name → full_name', 'تغییر name به full_name'),at(1),s=>{s.wire=s.fmt==='name'?'full_name: Mina':'1: Mina';s.stage=2;say(s,s.fmt==='name'?'The wire now says full_name.':'The wire is unchanged: tag 1 still means the same field.',s.fmt==='name'?'روی سیم حالا full_name است.':'روی سیم تغییری نکرد؛ tag ۱ هنوز همان فیلد است.',0,1);}),
      A('old',B('Old service reads the record', 'سرویس قدیمی رکورد را می‌خواند'),at(2),s=>{s.read=s.fmt==='name'?'name = ∅ (missing)':'name = Mina';s.stage=3;say(s,s.fmt==='name'?'The old reader looks for name and finds nothing.':'The old reader still finds its field by number.',s.fmt==='name'?'خوانندهٔ قدیمی دنبال name می‌گردد و چیزی نمی‌یابد.':'خوانندهٔ قدیمی فیلدش را هنوز با شماره پیدا می‌کند.',1,2);})
    ],s=>[`format=${s.fmt||'?'}`,s.wire,s.read||'∅']);

  add('secondary',B('Search by color across shards', 'جست‌وجو بر اساس رنگ در بین شاردها'),
    B('Choose a local or a global secondary index, write a red item, then search for red items.', 'ایندکس ثانویهٔ محلی یا سراسری را انتخاب کن، یک آیتم قرمز بنویس و بعد قرمزها را جست‌وجو کن.'),
    B('Three shards. A local index covers only its own shard, so a search must ask every shard. A global index is partitioned by term and lives on another shard, so one search asks one place but each write touches two shards.', 'سه شارد. ایندکس محلی فقط شارد خودش را می‌پوشاند و جست‌وجو باید از همهٔ شاردها بپرسد. ایندکس سراسری بر اساس term پارتیشن شده و روی شارد دیگری است؛ جست‌وجو یک جا می‌پرسد ولی هر نوشتن دو شارد را درگیر می‌کند.'),
    [B('Shard 1', 'شارد ۱'),B('Shard 2', 'شارد ۲'),B('Shard 3', 'شارد ۳')],
    ()=>({kind:null,writes:0,asked:0}),[
      A('local',B('Local index per shard', 'ایندکس محلی هر شارد'),at(0),s=>{s.kind='local';s.stage=1;say(s,'Each shard indexes only its own rows.','هر شارد فقط ردیف‌های خودش را ایندکس می‌کند.');}),
      A('global',B('Global index by term', 'ایندکس سراسری بر اساس term'),at(0),s=>{s.kind='global';s.stage=1;say(s,'The term red is owned by shard 3.','term قرمز مال شارد ۳ است.');}),
      A('write',B('Write a red item on shard 1', 'نوشتن آیتم قرمز روی شارد ۱'),at(1),s=>{s.writes=s.kind==='local'?1:2;s.stage=2;say(s,`The write touched ${s.writes} shard(s).`,`این نوشتن ${s.writes} شارد را درگیر کرد.`,0,1);}),
      A('search',B('Search for red items', 'جست‌وجوی قرمزها'),at(2),s=>{s.asked=s.kind==='local'?3:1;s.stage=3;say(s,`The search contacted ${s.asked} shard(s)${s.kind==='local'?': one slow shard slows the whole search.':'.'}`,`جست‌وجو با ${s.asked} شارد تماس گرفت${s.kind==='local'?'؛ یک شارد کند کل جست‌وجو را کند می‌کند.':'.'}`,1,2);})
    ],s=>[`index=${s.kind||'?'}\nitem written here=${s.writes?'yes':'no'}`,`index entry=${s.kind==='global'&&s.writes?'no':'—'}`,`index owner=${s.kind==='global'?'yes: red':'—'}\nwrites=${s.writes}\nasked=${s.asked}`]);

  add('twopc',B('The coordinator dies after prepare', 'هماهنگ‌کننده بعد از prepare می‌میرد'),
    B('Both participants vote yes, then the coordinator crashes. Decide whether it logged its decision first.', 'هر دو شرکت‌کننده بله می‌گویند، بعد هماهنگ‌کننده خراب می‌شود. تصمیم بگیر ابتدا تصمیمش را ثبت کرده باشد یا نه.'),
    B('After voting yes a participant must wait for the coordinator: it cannot commit or abort alone. A durable decision log lets a restarted coordinator finish the job.', 'شرکت‌کننده بعد از رأی بله باید منتظر هماهنگ‌کننده بماند و تنها نمی‌تواند commit یا abort کند. لاگ پایدار تصمیم اجازه می‌دهد هماهنگ‌کنندهٔ راه‌اندازی‌شده کار را تمام کند.'),
    [B('Coordinator', 'هماهنگ‌کننده'),B('Participant A', 'شرکت‌کنندهٔ A'),B('Participant B', 'شرکت‌کنندهٔ B')],
    ()=>({durable:null,coord:'idle',a:'working',b:'working',locks:false}),[
      A('durable',B('Decision log is durable', 'لاگ تصمیم پایدار است'),at(0),s=>{s.durable=true;s.stage=1;say(s,'The decision will be written to disk before it is sent.','تصمیم پیش از ارسال روی دیسک نوشته می‌شود.');}),
      A('volatile',B('Decision only in memory', 'تصمیم فقط در حافظه'),at(0),s=>{s.durable=false;s.stage=1;say(s,'The decision lives only in RAM.','تصمیم فقط در RAM است.');}),
      A('prepare',B('Prepare: both vote yes', 'prepare: هر دو بله می‌گویند'),at(1),s=>{s.coord='decided commit';s.a=s.b='prepared';s.locks=true;s.stage=2;say(s,'Both hold locks and wait for the verdict.','هر دو قفل را نگه داشته و منتظر حکم‌اند.',0,1);}),
      A('crash',B('Coordinator crashes', 'خرابی هماهنگ‌کننده'),at(2),s=>{s.coord='down';s.stage=3;say(s,'The participants hear nothing. They are in doubt and keep their locks.','شرکت‌کننده‌ها خبری نمی‌شنوند؛ در ابهام‌اند و قفل‌ها را نگه می‌دارند.',0,0);}),
      A('restart',B('Restart the coordinator', 'راه‌اندازی هماهنگ‌کننده'),at(3),s=>{if(s.durable){s.coord='commit sent';s.a=s.b='committed';s.locks=false;}else{s.coord='decision lost';}s.stage=4;say(s,s.durable?'The log supplied the decision; both committed and released their locks.':'The decision is gone. The prepared participants stay blocked until an operator intervenes.',s.durable?'لاگ تصمیم را داد؛ هر دو commit و قفل‌ها آزاد شدند.':'تصمیم از بین رفته. شرکت‌کننده‌ها تا دخالت اپراتور مسدود می‌مانند.',0,2);})
    ],s=>[s.coord,`${s.a}\nlocks=${s.locks}`,`${s.b}\nlocks=${s.locks}`]);

  add('timeout',B('Slow or dead?', 'کند است یا مرده؟'),
    B('Pick a failure-detection timeout, let the node stall for 3 seconds, then let it really crash.', 'timeout تشخیص خرابی را انتخاب کن، بگذار گره ۳ ثانیه متوقف شود و بعد واقعاً خراب شود.'),
    B('The monitor cannot tell a stalled node from a dead one; it only sees silence. A short timeout reacts fast but misjudges stalls; a long one is accurate but slow.', 'پایشگر گرهٔ متوقف را از گرهٔ مرده تشخیص نمی‌دهد و فقط سکوت می‌بیند. timeout کوتاه سریع است ولی توقف را اشتباه می‌فهمد؛ بلند دقیق ولی کند است.'),
    [B('Monitor', 'پایشگر'),B('Node', 'گره'),B('Verdict', 'حکم')],
    ()=>({timeout:null,node:'up',verdict:'—',outage:0}),[
      A('short',B('Timeout 1 s', 'timeout یک ثانیه'),at(0),s=>{s.timeout=1;s.stage=1;say(s,'Silence for 1 second means dead.','یک ثانیه سکوت یعنی مرده.');}),
      A('long',B('Timeout 10 s', 'timeout ده ثانیه'),at(0),s=>{s.timeout=10;s.stage=1;say(s,'Silence for 10 seconds means dead.','ده ثانیه سکوت یعنی مرده.');}),
      A('stall',B('Node stalls for 3 s (GC pause)', 'گره ۳ ثانیه متوقف می‌شود'),at(1),s=>{s.node='stalled';s.verdict=s.timeout<3?'declared dead (wrongly)':'still alive';s.stage=2;say(s,s.timeout<3?'False alarm: failover starts for a node that was only paused, and it may wake up thinking it is the leader.':'The monitor waited out the pause; nothing happened.',s.timeout<3?'هشدار غلط: failover برای گرهی شروع می‌شود که فقط متوقف بود و ممکن است بیدار شود و خود را رهبر بداند.':'پایشگر توقف را تحمل کرد و اتفاقی نیفتاد.',1,0);}),
      A('crash',B('Node really crashes', 'گره واقعاً خراب می‌شود'),at(2),s=>{s.node='dead';s.outage=s.timeout;s.verdict='declared dead (correctly)';s.stage=3;say(s,`Detected after ${s.timeout} s: that is how long clients were failing.`,`پس از ${s.timeout} ثانیه تشخیص داده شد؛ مشتری‌ها به همین مدت خطا می‌دیدند.`,1,0);})
    ],s=>[`timeout=${s.timeout??'?'} s`,`node=${s.node}`,`${s.verdict}\nunnoticed outage=${s.outage} s`]);

  add('ephemeral',B('The lock holder disappears', 'دارندهٔ قفل ناپدید می‌شود'),
    B('Client A takes a lock and crashes. Choose whether the lock is tied to a session.', 'کلاینت A قفل را می‌گیرد و خراب می‌شود. انتخاب کن قفل به یک session وابسته باشد یا نه.'),
    B('An ephemeral lock disappears when its owner session times out. A plain key stays until someone deletes it.', 'قفل ephemeral وقتی session صاحبش timeout شود حذف می‌شود. کلید ساده می‌ماند تا کسی آن را حذف کند.'),
    [B('Lock service', 'سرویس قفل'),B('Client A', 'کلاینت A'),B('Client B', 'کلاینت B')],
    ()=>({kind:null,owner:'free',a:'idle',b:'idle',time:0}),[
      A('session',B('Ephemeral lock with a session', 'قفل ephemeral با session'),at(0),s=>{s.kind='session';s.stage=1;say(s,'The lock lives as long as the client session.','قفل تا زمانی که session کلاینت زنده است می‌ماند.');}),
      A('plain',B('Plain lock key', 'کلید ساده'),at(0),s=>{s.kind='plain';s.stage=1;say(s,'The lock stays until deleted.','قفل تا حذف‌شدن می‌ماند.');}),
      A('acquire',B('A acquires the lock', 'A قفل را می‌گیرد'),at(1),s=>{s.owner='A';s.a='holding';s.stage=2;say(s,'A is working inside the critical section.','A داخل بخش بحرانی کار می‌کند.',1,0);}),
      A('crash',B('A crashes; B tries to lock', 'A خراب می‌شود؛ B تلاش می‌کند'),at(2),s=>{s.a='dead';s.b='blocked';s.stage=3;say(s,'B is refused: the service still lists A as the owner.','B رد می‌شود؛ سرویس هنوز A را صاحب قفل می‌داند.',2,0);}),
      A('wait',B('30 seconds pass', '۳۰ ثانیه می‌گذرد'),at(3),s=>{s.time=30;if(s.kind==='session'){s.owner='B';s.b='holding';}s.stage=4;say(s,s.kind==='session'?'A session expired, its lock vanished and B took over.':'Nobody releases a plain key: B waits forever. The system is stuck.',s.kind==='session'?'session A منقضی شد، قفلش حذف شد و B آن را گرفت.':'هیچ‌کس کلید ساده را آزاد نمی‌کند؛ B تا ابد منتظر می‌ماند و سیستم گیر می‌کند.',0,2);})
    ],s=>[`owner=${s.owner}\ntime=${s.time} s`,s.a,s.b]);

  add('rerun',B('Rerun a job whose input moved', 'اجرای دوبارهٔ کاری که ورودی‌اش تغییر کرد'),
    B('A job crashes at the end of its first attempt. Meanwhile a new record arrives. Retry and compare.', 'یک کار در پایان تلاش اول خراب می‌شود. در همین حال رکورد تازه‌ای می‌رسد. دوباره اجرا کن و مقایسه کن.'),
    B('The first attempt counted 3 records. If the input is an immutable snapshot, a retry sees the same 3. If the file is edited in place, the retry may see 4.', 'تلاش اول ۳ رکورد را شمرد. اگر ورودی snapshot تغییرناپذیر باشد، تلاش دوباره همان ۳ را می‌بیند. اگر فایل در جا ویرایش شود، ممکن است ۴ ببیند.'),
    [B('Input', 'ورودی'),B('Attempts', 'تلاش‌ها'),B('Output', 'خروجی')],
    ()=>({kind:null,input:3,first:null,out:null}),[
      A('immutable',B('Immutable snapshot', 'snapshot تغییرناپذیر'),at(0),s=>{s.kind='immutable';s.stage=1;say(s,'The job reads a fixed snapshot of the input.','کار یک snapshot ثابت از ورودی را می‌خواند.');}),
      A('mutable',B('File edited in place', 'فایل در جا ویرایش می‌شود'),at(0),s=>{s.kind='mutable';s.stage=1;say(s,'The job reads whatever the file holds right now.','کار آنچه را فایل الان دارد می‌خواند.');}),
      A('run',B('Attempt 1 counts, then crashes', 'تلاش ۱ می‌شمارد و خراب می‌شود'),at(1),s=>{s.first=3;s.stage=2;say(s,'Attempt 1 counted 3 but crashed before publishing.','تلاش ۱ عدد ۳ را شمرد ولی پیش از انتشار خراب شد.',0,1);}),
      A('append',B('A new record is appended', 'رکورد تازه اضافه می‌شود'),at(2),s=>{if(s.kind==='mutable')s.input=4;s.stage=3;say(s,s.kind==='mutable'?'The file now holds 4 records.':'The new record goes to a new file; the snapshot is untouched.',s.kind==='mutable'?'فایل حالا ۴ رکورد دارد.':'رکورد جدید در فایل تازه می‌رود و snapshot دست‌نخورده است.',0,0);}),
      A('retry',B('Retry', 'اجرای دوباره'),at(3),s=>{s.out=s.input;s.stage=4;say(s,s.out===s.first?'The retry produced exactly what attempt 1 would have: reruns are safe.':'The retry says 4 while attempt 1 said 3: the result depends on when you ran it.',s.out===s.first?'اجرای دوباره دقیقاً همان نتیجهٔ تلاش ۱ را داد؛ بازاجرا امن است.':'اجرای دوباره ۴ می‌گوید ولی تلاش ۱ می‌گفت ۳؛ نتیجه به زمان اجرا بستگی دارد.',1,2);})
    ],s=>[`records=${s.input}\n${s.kind||'?'}`,`attempt 1 counted=${s.first??'∅'}`,`output=${s.out??'∅'}`]);

  add('ordering',B('Create then delete, seen backwards', 'ساخت و بعد حذف، معکوس دیده می‌شود'),
    B('Send create(u1) and delete(u1) and choose how events are assigned to partitions.', 'create(u1) و delete(u1) را بفرست و انتخاب کن رویدادها چگونه به پارتیشن‌ها بروند.'),
    B('A log keeps order only inside one partition. Round-robin spreads one entity over partitions; key-based routing keeps it in one.', 'log فقط داخل یک پارتیشن ترتیب را نگه می‌دارد. round-robin یک موجودیت را بین پارتیشن‌ها پخش می‌کند و مسیریابی با کلید آن را در یک پارتیشن نگه می‌دارد.'),
    [B('Producer', 'تولیدکننده'),B('Partitions', 'پارتیشن‌ها'),B('Consumer sees', 'مصرف‌کننده می‌بیند')],
    ()=>({mode:null,p0:[],p1:[],seen:[]}),[
      A('rr',B('Round-robin partitioning', 'پارتیشن‌بندی round-robin'),at(0),s=>{s.mode='rr';s.stage=1;say(s,'Each event goes to the next partition.','هر رویداد به پارتیشن بعدی می‌رود.');}),
      A('key',B('Partition by user key', 'پارتیشن‌بندی با کلید کاربر'),at(0),s=>{s.mode='key';s.stage=1;say(s,'All events of u1 go to the same partition.','همهٔ رویدادهای u1 به یک پارتیشن می‌روند.');}),
      A('send',B('Send create then delete', 'ارسال create و بعد delete'),at(1),s=>{s.p0=['create u1'];s.p1=s.mode==='rr'?['delete u1']:[];if(s.mode==='key')s.p0.push('delete u1');s.stage=2;say(s,'Both events are stored.','هر دو رویداد ذخیره شد.',0,1);}),
      A('read',B('Consumer reads; partition 1 is faster', 'مصرف‌کننده می‌خواند؛ پارتیشن ۱ سریع‌تر است'),at(2),s=>{s.seen=s.mode==='rr'?['delete u1','create u1']:['create u1','delete u1'];s.stage=3;say(s,s.mode==='rr'?'The consumer saw delete before create: the deleted user is resurrected downstream.':'The order is preserved: the user ends deleted.',s.mode==='rr'?'مصرف‌کننده delete را قبل از create دید؛ کاربر حذف‌شده پایین‌دست زنده می‌شود.':'ترتیب حفظ شد؛ کاربر در نهایت حذف است.',1,2);})
    ],s=>[`mode=${s.mode||'?'}`,`p0: ${s.p0.join(', ')||'∅'}\np1: ${s.p1.join(', ')||'∅'}`,s.seen.length?s.seen.join('\n→ '):'∅']);

  add('reconcile',B('A late event after the window closed', 'رویداد دیررسیده بعد از بسته‌شدن پنجره'),
    B('A stream counts 10 events live, then 2 late ones arrive. Choose whether a batch job corrects the count.', 'یک stream ده رویداد را زنده می‌شمارد و بعد ۲ رویداد دیررس می‌رسد. انتخاب کن یک batch آن را اصلاح کند یا نه.'),
    B('The stream closed its window and drops late events. A nightly batch recomputes from the full log and replaces the served value.', 'stream پنجره را بسته و رویداد دیررس را کنار می‌گذارد. batch شبانه از لاگ کامل دوباره حساب می‌کند و مقدار نمایش‌داده‌شده را عوض می‌کند.'),
    [B('Stream layer', 'لایهٔ stream'),B('Batch layer', 'لایهٔ batch'),B('Served total', 'مجموع نمایش‌داده‌شده')],
    ()=>({both:null,stream:0,late:0,batch:null}),[
      A('streamonly',B('Stream only', 'فقط stream'),at(0),s=>{s.both=false;s.stage=1;say(s,'The stream is the only computation.','stream تنها محاسبه است.');}),
      A('both',B('Stream plus nightly batch', 'stream و batch شبانه'),at(0),s=>{s.both=true;s.stage=1;say(s,'A batch job can recompute from the full log.','batch می‌تواند از لاگ کامل دوباره حساب کند.');}),
      A('live',B('10 events arrive live', 'ده رویداد زنده می‌رسد'),at(1),s=>{s.stream=10;s.stage=2;say(s,'The stream shows 10.','stream عدد ۱۰ را نشان می‌دهد.',0,2);}),
      A('late',B('2 late events arrive', 'دو رویداد دیررس می‌رسد'),at(2),s=>{s.late=2;s.stage=3;say(s,'The window already closed: the stream ignores them, though the log keeps them.','پنجره بسته شده؛ stream آن‌ها را نادیده می‌گیرد ولی لاگ نگهشان می‌دارد.',0,0);}),
      A('night',B('The night passes', 'شب می‌گذرد'),at(3),s=>{if(s.both)s.batch=s.stream+s.late;s.stage=4;say(s,s.both?'The batch recounted from the log: 12. The served value was corrected.':'Nothing recomputes: the dashboard stays at 10 although 12 events happened.',s.both?'batch از لاگ دوباره شمرد: ۱۲. مقدار نمایش‌داده‌شده اصلاح شد.':'چیزی دوباره حساب نمی‌شود؛ داشبورد روی ۱۰ می‌ماند با اینکه ۱۲ رویداد رخ داده.',1,2);})
    ],s=>[`counted=${s.stream}\nlate dropped=${s.late}`,s.batch===null?'∅':`recount=${s.batch}`,`served=${s.batch??s.stream}`]);

  add('proxy',B('No protected attribute, still biased', 'بدون ویژگی حفاظت‌شده هم سوگیری هست'),
    B('Remove the protected attribute from a lending model, train it, then try to measure fairness.', 'ویژگی حفاظت‌شده را از مدل وام حذف کن، مدل را آموزش بده و بعد انصاف را اندازه بگیر.'),
    B('Postcode correlates with group membership, so the model reconstructs it. Group labels kept only for auditing let you see the gap and correct for it.', 'کد پستی با عضویت گروه هم‌بسته است؛ پس مدل آن را بازسازی می‌کند. برچسب گروه که فقط برای ممیزی نگه داشته شود، فاصله را نشان می‌دهد و اصلاحش ممکن می‌کند.'),
    [B('Training data', 'داده آموزش'),B('Model', 'مدل'),B('Acceptance by group', 'پذیرش به تفکیک گروه')],
    ()=>({keep:null,model:null,rates:null,fixed:false}),[
      A('drop',B('Delete the group column everywhere', 'حذف ستون گروه از همه‌جا'),at(0),s=>{s.keep=false;s.stage=1;say(s,'No group labels exist anywhere.','هیچ‌جا برچسب گروه وجود ندارد.');}),
      A('audit',B('Remove it from the model, keep it for audit', 'حذف از مدل و نگه‌داری برای ممیزی'),at(0),s=>{s.keep=true;s.stage=1;say(s,'The model never sees it; the audit table does.','مدل آن را نمی‌بیند ولی جدول ممیزی دارد.');}),
      A('train',B('Train using postcode and income', 'آموزش با کد پستی و درآمد'),at(1),s=>{s.model='uses postcode';s.stage=2;say(s,'Postcode carries most of what the group column carried.','کد پستی بیشتر آنچه ستون گروه داشت را حمل می‌کند.',0,1);}),
      A('measure',B('Measure acceptance by group', 'اندازه‌گیری پذیرش هر گروه'),at(2),s=>{s.rates=s.keep?'A 70%  B 40%':'cannot split by group';s.stage=3;say(s,s.keep?'The audit table shows a 30-point gap.':'Without labels you can only see one overall number: the gap is invisible.',s.keep?'جدول ممیزی ۳۰ واحد فاصله نشان می‌دهد.':'بدون برچسب فقط یک عدد کلی می‌بینی و فاصله دیده نمی‌شود.',1,2);}),
      A('fix',B('Adjust thresholds per audit result', 'تنظیم آستانه‌ها با نتیجهٔ ممیزی'),s=>s.stage===3&&s.keep,s=>{s.fixed=true;s.rates='A 60%  B 55%';s.stage=4;say(s,'The gap shrank to 5 points, and you can show the evidence.','فاصله به ۵ واحد رسید و می‌توانی شواهدش را نشان دهی.',1,2);}),
      A('ship',B('Ship it', 'انتشار مدل'),s=>s.stage===3&&!s.keep,s=>{s.stage=4;say(s,'The model ships. The unfairness is real, just unmeasured.','مدل منتشر می‌شود؛ ناعدالتی واقعی است ولی اندازه‌گیری نشده.',1,2);})
    ],s=>[`group column=${s.keep===null?'?':s.keep?'audit only':'deleted'}`,s.model||'∅',s.rates||'∅']);

  const clone = s => JSON.parse(JSON.stringify(s));
  function transition(id, state, actionId) {
    const model=models[id], action=model.actions.find(a=>a.id===actionId);
    if(!action || !action.when(state)) throw new Error(`Unavailable action: ${id}/${actionId}`);
    const next=clone(state); action.run(next); return next;
  }
  if(typeof module!=='undefined'&&module.exports) module.exports={models,transition};
  if(typeof document==='undefined')return;
  const escape = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const bi = text => `<span class="en">${escape(text.en)}</span><span class="fa">${escape(text.fa)}</span><span class="zh">${escape(text.zh)}</span>`;
  const icon = name => `<svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${({step:'<path d="m6 5 9 7-9 7zM19 5v14"/>',back:'<path d="M9 5 2 12l7 7M2 12h14a5 5 0 0 0 0-10"/>',reset:'<path d="M3 3v6h6M3.5 9A9 9 0 1 1 3 15"/>',play:'<path d="m7 4 13 8-13 8z"/>',pause:'<path d="M8 4v16M16 4v16"/>'})[name]}</svg>`;
  function mount(el) {
    if(el.dataset.ready)return;
    const model=models[el.dataset.lab];if(!model)return;
    el.dataset.ready='true';
    let history=[{state:model.initial(),action:null}], cursor=0, timer=null, flowing=false;
    const titleId=`lab-title-${model.id}`;
    el.setAttribute('aria-labelledby',titleId);
    el.innerHTML=`<div class="concept-lab-head"><h3 id="${titleId}">${bi(model.title)}</h3><p>${bi(model.prompt)}</p></div><div class="lab-scene" role="group" aria-label="System state"><svg class="lab-links" aria-hidden="true"><defs><marker id="ah-${model.id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M1 1 9 5 1 9z" fill="currentColor"/></marker></defs></svg><div class="lab-nodes"></div><div class="lab-bubble" aria-hidden="true"></div></div><div class="lab-flow-note" aria-live="polite"></div><div class="lab-feedback" aria-live="polite" aria-atomic="true"></div><div class="lab-choices" role="group"></div><div class="lab-toolbar"><button type="button" data-lab-control="back">${icon('back')}${bi(B('Back one step','یک قدم عقب'))}</button><button type="button" data-lab-control="step">${icon('step')}${bi(B('Next step','گام بعد'))}</button><button type="button" data-lab-control="play">${icon('play')}${bi(B('Play steps','پخش مراحل'))}</button><button type="button" data-lab-control="flow">${icon('play')}${bi(B('Play whole flow','نمایش کل فلو'))}</button><button type="button" data-lab-control="reset">${icon('reset')}${bi(B('Reset','شروع دوباره'))}</button><span class="lab-position"></span></div><details class="lab-history"><summary>${bi(B('Event history','تاریخچهٔ رویدادها'))}</summary><ol></ol></details><details class="lab-assumptions"><summary>${bi(B('Teaching model and assumptions','مدل آموزشی و فرض‌ها'))}</summary><p>${bi(model.assumption)}</p><p>${bi(B('All state stays in this page. Values and ticks illustrate the stated rules; they are not infrastructure measurements.','تمام وضعیت در همین صفحه است؛ مقدارها و نوبت‌ها قواعد مدل را نشان می‌دهند و اندازه‌گیری زیرساخت نیستند.'))}</p></details><a class="lab-studio-link" href="../studio/index.html?chapter=${el.dataset.chapter}">${bi(B('Continue with chapter exercises in the studio','ادامه با تمرین‌های فصل در استودیو'))}<span aria-hidden="true"> →</span></a>`;
    const controls=Object.fromEntries([...el.querySelectorAll('[data-lab-control]')].map(b=>[b.dataset.labControl,b]));
    const state=()=>history[cursor].state;
    const available=()=>model.actions.filter(a=>a.when(state()));
    function stop(){if(timer){clearInterval(timer);timer=null;}flowing=false;el.querySelector('.lab-flow-note').innerHTML='';controls.play.innerHTML=icon('play')+bi(B('Play steps','پخش مراحل'));controls.flow.innerHTML=icon('play')+bi(B('Play whole flow','نمایش کل فلو'));}
    const BAD=/crash|kill|drop|pause|abort|delete|corrupt|partition|celebrity|burst|freeze/;
    function animate(move,action){
      const scene=el.querySelector('.lab-scene'),cards=[...scene.querySelectorAll('.lab-node')],bubble=scene.querySelector('.lab-bubble');
      if(!move||document.documentElement.dataset.motion==='off'||!bubble.animate)return;
      const bad=BAD.test(action.id),sr=scene.getBoundingClientRect();
      const at=i=>{const r=cards[i].getBoundingClientRect();return {x:r.left-sr.left+r.width/2,y:r.top-sr.top+r.height/2};};
      const flash=(i,cls)=>{cards[i].classList.remove(cls);void cards[i].offsetWidth;cards[i].classList.add(cls);};
      bubble.innerHTML=bi(action.label);bubble.classList.toggle('bad',bad);
      if(move[0]===move[1]){flash(move[1],bad?'shake':'pulse');return;}
      const a=at(move[0]),b=at(move[1]),key=Math.min(...move)+'-'+Math.max(...move),link=scene.querySelector(`.lab-link[data-key="${key}"]`);
      if(link){link.classList.add('active');setTimeout(()=>link.classList.remove('active'),1300);}
      flash(move[0],'send');
      const place=p=>`translate(${p.x}px,${p.y}px) translate(-50%,-50%)`;
      bubble.animate([{transform:place(a)+' scale(.6)',opacity:0},{opacity:1,offset:.18},{opacity:1,offset:.82},{transform:place(b)+' scale(1)',opacity:0}],{duration:1150,easing:'cubic-bezier(.45,0,.2,1)'}).onfinish=()=>flash(move[1],bad?'shake':'hit');
    }
    const ICON={client:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',queue:'<rect x="3" y="7" width="5" height="10" rx="1"/><rect x="10" y="7" width="5" height="10" rx="1"/><path d="M18 12h3m-1.5-1.5L21 12l-1.5 1.5"/>',log:'<path d="M5 4h14M5 9h14M5 14h9M5 19h6"/>',disk:'<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',search:'<circle cx="11" cy="11" r="6"/><path d="m20 20-4.5-4.5"/>',server:'<rect x="3" y="4" width="18" height="6" rx="1.5"/><rect x="3" y="14" width="18" height="6" rx="1.5"/><path d="M7 7h.01M7 17h.01"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',db:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/>',doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>'};
    const pickIcon=label=>{const l=label.en.toLowerCase();return /client|reader|user|buyer|request|arrival|consumer|claim|observ/.test(l)?'client':/queue|broker|relay|outbox|shuffle|message|publisher|lock service/.test(l)?'queue':/log|wal|ledger|history|event|stored/.test(l)?'log':/disk|sstable|backup|storage|table|memtable/.test(l)?'disk':/search|view|index|report|read result/.test(l)?'search':/clock|time|lamport/.test(l)?'clock':/leader|follower|replica|node|server|shard|worker|service|mapper|reducer|checkout|job|patrol|policy/.test(l)?'server':/db|database|account|record|author|row|profile|order|balance|primary/.test(l)?'db':'doc';};
    const hue=[...model.id].reduce((h,c)=>(h*31+c.charCodeAt(0))%360,7);
    el.style.setProperty('--lab-h',hue);
    const LAYOUT={stack:'outbox wal schema eventlog scan rolling dirty combiner olap rpc tail btree rename reconcile',fan:'replication failover monotonic hotkey fencing secondary ordering timeout',tri:'leaderless quorum lamport privacy unique batch rebuild retry feedback twopc ephemeral rerun proxy hops'};
    const layout=Object.keys(LAYOUT).find(k=>LAYOUT[k].split(' ').includes(model.id))||'row';
    const LINKS={row:[[0,1],[1,2]],stack:[[0,1],[1,2]],fan:[[0,1],[0,2]],tri:[[0,1],[0,2],[1,2]]}[layout];
    function drawLinks(){
      const scene=el.querySelector('.lab-scene'),svg=scene.querySelector('.lab-links'),cards=[...scene.querySelectorAll('.lab-node')];if(cards.length<3)return;
      const sr=scene.getBoundingClientRect(),box=cards.map(c=>{const r=c.getBoundingClientRect();return {w:r.width,h:r.height,x:r.left-sr.left+r.width/2,y:r.top-sr.top+r.height/2};});
      const edge=(a,b)=>{const dx=b.x-a.x,dy=b.y-a.y,k=Math.min(dx?(a.w/2+6)/Math.abs(dx):1e9,dy?(a.h/2+6)/Math.abs(dy):1e9);return {x:a.x+dx*k,y:a.y+dy*k};};
      svg.setAttribute('viewBox',`0 0 ${sr.width} ${sr.height}`);svg.querySelectorAll('line').forEach(l=>l.remove());
      for(const [i,j] of LINKS){const p=edge(box[i],box[j]),q=edge(box[j],box[i]),line=document.createElementNS('http://www.w3.org/2000/svg','line');line.setAttribute('x1',p.x);line.setAttribute('y1',p.y);line.setAttribute('x2',q.x);line.setAttribute('y2',q.y);line.setAttribute('class','lab-link');line.dataset.key=i+'-'+j;line.setAttribute('marker-end',`url(#ah-${model.id})`);svg.append(line);}
    }
    if('ResizeObserver'in root)new ResizeObserver(()=>drawLinks()).observe(el);
    let shown=null;
    function render(animateStep){
      const s=state();const view=model.view(s),before=animateStep&&shown?shown:null;shown=view;
      el.querySelector('.lab-nodes').innerHTML=view.map((value,i)=>`<div class="lab-node${/\b(down|frozen|error)\b/.test(value)?' is-down':''}${before&&before[i]!==value?' changed':''}"><b><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICON[pickIcon(model.labels[i])]}</svg>${bi(model.labels[i])}</b><pre dir="ltr">${escape(value)}</pre></div>`).join('');
      el.querySelector('.lab-nodes').dataset.layout=layout;drawLinks();
      el.querySelector('.lab-feedback').innerHTML=bi(s.message);
      el.querySelector('.lab-choices').innerHTML=available().map(a=>`<button type="button" data-lab-action="${a.id}">${bi(a.label)}</button>`).join('')||`<p class="lab-done">${bi(B('Run complete. Step back to try another decision.','اجرا تمام شد؛ برای امتحان تصمیم دیگر یک قدم عقب برو.'))}</p>`;
      controls.back.disabled=cursor===0;controls.step.disabled=available().length!==1;controls.play.disabled=available().length!==1;
      el.querySelector('.lab-position').innerHTML=bi(B(`Step ${cursor}`,`گام ${cursor}`));
      el.querySelector('.lab-history ol').innerHTML=history.slice(0,cursor+1).map((h,i)=>`<li>${i?bi(model.actions.find(a=>a.id===h.action).label):bi(B('Prepared initial state','وضعیت اولیهٔ آماده'))} — ${bi(h.state.message)}</li>`).join('');
      if(animateStep&&history[cursor].action)animate(s.move,model.actions.find(a=>a.id===history[cursor].action));
      if(!available().length&&!flowing)stop();
    }
    function run(id){history=history.slice(0,cursor+1);history.push({state:transition(model.id,state(),id),action:id});cursor++;render(true);}
    function allPaths(){
      const leaves=[];(function dfs(st,path){if(leaves.length>=300)return;const av=model.actions.filter(a=>a.when(st));if(!av.length){leaves.push(path);return;}for(const a of av)dfs(transition(model.id,st,a.id),[...path,a.id]);})(model.initial(),[]);
      const firsts=new Set(),pick=[];for(const p of leaves)if(!firsts.has(p[0])){firsts.add(p[0]);pick.push(p);}
      for(const p of leaves){if(pick.length>=4)break;if(!pick.includes(p))pick.push(p);}return pick.slice(0,4);
    }
    function playFlow(){
      stop();const paths=allPaths();let pi=0,si=0;flowing=true;controls.flow.innerHTML=icon('pause')+bi(B('Pause','مکث'));
      const note=el.querySelector('.lab-flow-note'),begin=()=>{history=[{state:model.initial(),action:null}];cursor=0;render(false);const first=model.actions.find(a=>a.id===paths[pi][0]).label;note.innerHTML=bi(B(`Scenario ${pi+1} of ${paths.length}: `,`سناریو ${pi+1} از ${paths.length}: `))+bi(first);};
      begin();
      timer=setInterval(()=>{if(si<paths[pi].length){run(paths[pi][si++]);}else{pi++;if(pi>=paths.length){stop();return;}si=0;begin();}},1500);
    }
    function advance(){const actions=available();if(actions.length===1){run(actions[0].id);}else{stop();el.querySelector('.lab-choices button')?.focus();}}
    el.addEventListener('click',e=>{
      const action=e.target.closest('[data-lab-action]');if(action){stop();run(action.dataset.labAction);(el.querySelector('.lab-choices button')||controls.back).focus({preventScroll:true});return;}
      const button=e.target.closest('[data-lab-control]');if(!button)return;
      switch(button.dataset.labControl){
        case 'back':stop();if(cursor){cursor--;render(false);}break;
        case 'flow':if(flowing)stop();else playFlow();break;
        case 'reset':stop();history=[{state:model.initial(),action:null}];cursor=0;render(false);break;
        case 'step':stop();advance();break;
        case 'play':if(timer){stop();}else if(available().length===1){controls.play.innerHTML=icon('pause')+bi(B('Pause','مکث'));advance();if(available().length===1)timer=setInterval(advance,1200);}else{el.querySelector('.lab-choices button')?.focus();}break;
      }
    });
    // Stop timers off-screen or when the document is hidden; no autonomous background work.
    document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
    if('IntersectionObserver'in root){new IntersectionObserver(entries=>{if(!entries[0].isIntersecting)stop();}).observe(el);}
    function localizeLabels(){const lang={fa:'fa','zh-Hant':'zh'}[document.documentElement.lang]||'en';el.querySelector('.lab-scene').setAttribute('aria-label',B('Current system state','وضعیت فعلی سیستم')[lang]);el.querySelector('.lab-choices').setAttribute('aria-label',B('Choose the next action','کار بعدی را انتخاب کن')[lang]);}
    localizeLabels();
    new MutationObserver(localizeLabels).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
    render(false);
  }
  function init(){const labs=document.querySelectorAll('.concept-lab[data-lab]');if('IntersectionObserver'in root){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){mount(entry.target);observer.unobserve(entry.target);}}),{rootMargin:'400px'});labs.forEach(el=>observer.observe(el));}else labs.forEach(mount);}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})(typeof window==='undefined'?globalThis:window);
